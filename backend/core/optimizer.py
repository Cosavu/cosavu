import os
import time
import asyncio
from typing import List
from groq import Groq
from backend.core.ir import PromptIR, PromptBlock, BlockType

# Mock tokenizer estimate (char count / 4)
def count_tokens(text: str) -> int:
    return len(text) // 4

class PromptOptimizer:
    def __init__(self):
        self.model = "llama-3.1-8b-instant"
        self.client = Groq(api_key=os.environ.get("GROQ_API_KEY"))
        # Semaphore to prevent rate limit storms (Groq Tier 1 limits ~30 RPM, so 5 concurrent is safer)
        self._semaphore = asyncio.Semaphore(5)

    def _classify_and_split(self, text: str) -> List[PromptBlock]:
        """
        Improved lexer that detects block prefixes even on single lines.
        """
        lines = text.split("\n")
        blocks = []
        current_type = BlockType.INSTRUCTION
        current_content = []

        # Keywords for detection
        type_map = {
            "ACTION": BlockType.INSTRUCTION,
            "SYSTEM": BlockType.IDENTITY,
            "ROLE": BlockType.IDENTITY,
            "CONTEXT": BlockType.CONTEXT,
            "DATA": BlockType.CONTEXT,
            "EXAMPLE": BlockType.EXAMPLE,
            "FEW-SHOT": BlockType.EXAMPLE,
            "CONSTRAINT": BlockType.CONSTRAINT,
            "RULE": BlockType.CONSTRAINT,
            "FORMAT": BlockType.OUTPUT_FORMAT,
        }

        for line in lines:
            stripped = line.strip()
            if not stripped:
                if current_content:
                    current_content.append(line)
                continue
            
            # Detect type change via prefix (e.g., "INSTRUCTION: ...")
            detected_type = None
            upper_line = stripped.upper()
            for key, btype in type_map.items():
                if upper_line.startswith(key + ":") or upper_line.startswith(key + "S:"):
                    detected_type = btype
                    break
            
            # Additional heuristic checks
            if not detected_type:
                lower_line = stripped.lower()
                if "you are" in lower_line and len(stripped) < 100:
                    detected_type = BlockType.IDENTITY
                elif ("must" in lower_line or "do not" in lower_line) and len(stripped) < 200:
                    detected_type = BlockType.CONSTRAINT

            if detected_type and detected_type != current_type:
                if current_content:
                    content = "\n".join(current_content).strip()
                    if content:
                        blocks.append(PromptBlock(
                            block_type=current_type,
                            content=content,
                            original_tokens=count_tokens(content)
                        ))
                    current_content = []
                current_type = detected_type
            
            current_content.append(line)

        # Final block
        if current_content:
            content = "\n".join(current_content).strip()
            if content:
                blocks.append(PromptBlock(
                    block_type=current_type,
                    content=content,
                    original_tokens=count_tokens(content)
                ))

        return blocks

    async def process(self, raw_text: str) -> PromptIR:
        start_time = time.time()
        blocks = self._classify_and_split(raw_text)
        
        ir = PromptIR(original_text=raw_text)
        ir.blocks = blocks
        ir.total_original_tokens = count_tokens(raw_text)
        
        tasks = []
        for block in ir.blocks:
            if block.block_type in [BlockType.INSTRUCTION, BlockType.CONSTRAINT, BlockType.IDENTITY, BlockType.OUTPUT_FORMAT]:
                tasks.append(self._optimize_block_content_async(block))
            elif block.block_type == BlockType.EXAMPLE:
                tasks.append(self._optimize_example_async(block))
            else:
                self._compress_context(block)

        if tasks:
            await asyncio.gather(*tasks)

        ir.total_optimized_tokens = sum(b.optimized_tokens for b in ir.blocks)
        ir.latency_ms = (time.time() - start_time) * 1000
        
        return ir

    def _compress_context(self, block: PromptBlock):
        # Heuristic compression: Whitespace normalisation + Deduplication
        original = block.content
        # 1. Whitespace
        text = " ".join(original.split())
        # 2. Naive duplication removal for large data
        if len(text) > 1000:
            lines = text.split(". ")
            seen = set()
            new_lines = []
            for l in lines:
                if l not in seen:
                    new_lines.append(l)
                    seen.add(l)
            text = ". ".join(new_lines)

        block.content = text
        block.optimized_tokens = count_tokens(text)
        block.is_compressed = True

    async def _call_model_with_fallback(self, messages, max_tokens=None):
        models = ["llama-3.1-8b-instant", "llama-3.3-70b-versatile"]
        last_exception = None
        for i, model in enumerate(models):
            try:
                async with self._semaphore:
                    response = await asyncio.to_thread(
                        self.client.chat.completions.create,
                        messages=messages,
                        model=model,
                        temperature=0.0, # Use 0.0 for deterministic optimization
                        max_tokens=max_tokens or 1024
                    )
                return response
            except Exception as e:
                print(f"[{model}] failed: {e}")
                last_exception = e
                if i < len(models) - 1:
                    await asyncio.sleep(0.5)
                    continue
        raise last_exception

    async def _optimize_block_content_async(self, block: PromptBlock):
        if count_tokens(block.content) < 5:
            block.optimized_tokens = block.original_tokens
            return

        # ENHANCED PROMPT OPTIMIZER - Grammar, Structure & Clarity
        system_prompt = (
            "You are a Prompt Optimizer. Clean up and restructure user prompts without changing their intent.\n\n"
            "RULES:\n"
            "1. FIX grammar, spelling, and punctuation.\n"
            "2. RESTRUCTURE into clear, concise sentences.\n"
            "3. REMOVE filler words ('like', 'stuff', 'just', 'basically').\n"
            "4. REMOVE unnecessary politeness ('please', 'could you', 'I want you to', 'hey', 'can u').\n"
            "5. USE direct imperative verbs ('Create', 'Write', 'Generate', 'Explain').\n"
            "6. PRESERVE the user's exact requirements - do NOT add suggestions, libraries, or details they didn't request.\n"
            "7. Keep sentences short and direct.\n\n"
            "CRITICAL: Output ONLY the cleaned prompt. "
            "Do NOT add information the user didn't ask for. "
            "Do NOT include quotes, preamble, or explanations."
        )

        try:
            response = await self._call_model_with_fallback(
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": f"<input>\n{block.content}\n</input>"}
                ]
            )
            optimized = response.choices[0].message.content.strip()
            
            # Post-processing: Clean up common model artifacts
            # Remove wrapping quotes
            if optimized.startswith('"') and optimized.endswith('"'):
                optimized = optimized[1:-1]
            if optimized.startswith("'") and optimized.endswith("'"):
                optimized = optimized[1:-1]
            
            # Remove common preamble phrases
            preambles = [
                "Here's the optimized prompt:",
                "Here is the optimized prompt:",
                "Optimized prompt:",
                "The optimized prompt is:",
                "Here's the refined prompt:",
                "Here is the refined prompt:",
            ]
            for preamble in preambles:
                if optimized.lower().startswith(preamble.lower()):
                    optimized = optimized[len(preamble):].strip()
                    # Remove quotes that might follow the preamble
                    if optimized.startswith('"') and optimized.endswith('"'):
                        optimized = optimized[1:-1]
                    break
            
            # Accept the optimization if we got a valid response
            if optimized and len(optimized) > 5:
                block.content = optimized
                block.optimized_tokens = count_tokens(optimized)
                block.is_compressed = True
            else:
                block.optimized_tokens = block.original_tokens
        except Exception as e:
            print(f"Optimization error: {e}")
            block.optimized_tokens = block.original_tokens

    async def _optimize_example_async(self, block: PromptBlock):
        system_prompt = (
            "Optimize these few-shot examples:\n"
            "1. Fix any grammatical or spelling errors in the examples.\n"
            "2. Distill into the most concise format while preserving meaning.\n"
            "3. Remove redundant or duplicate examples.\n"
            "4. Keep only unique logic patterns.\n"
            "5. Improve clarity and structure.\n"
            "OUTPUT: Return ONLY the optimized examples. No explanations."
        )
        try:
            response = await self._call_model_with_fallback(
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": block.content}
                ]
            )
            optimized = response.choices[0].message.content.strip()
            block.content = optimized
            block.optimized_tokens = count_tokens(optimized)
            block.is_compressed = True
        except:
            block.optimized_tokens = block.original_tokens
