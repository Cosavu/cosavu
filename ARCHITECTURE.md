
# Prompt Optimization Engine: Architecture & Design

## 1. System Philosophy
This system treats prompts as **software**, effectively acting as a **Compiler + Linter + Optimizer** for LLM inputs.
It separates the **Instructions/Logic** (Control Plane) from the **Context/Data** (Data Plane).

**Equation:** `P_optimized = Optimize(Instructions) + Compress(Context)`

## 2. Architecture: Single-Pass Compiler Pipeline (Sub-300ms Goal)

To achieve <300ms latency on large inputs, we avoid monolithic LLM calls. We pipeline the process:

```mermaid
graph TD
    A[Raw Prompt Input] -->|Stream| B(Lexer & Splitter)
    B --> C{Classifier}
    C -->|Instructions| D[Instruction Optimizer (Groq Llama-3-8b)]
    C -->|Context/Data| E[Heuristic Compressor]
    D --> F[Prompt IR]
    E --> F
    F --> G[CodeGen / Reassembly]
    G --> H[Final Optimized Prompt]
```

### Components:
1.  **Lexer/Splitter**: fast regex/rule-based splitting of prompt into 'blocks'.
2.  **Classifier**: rapidly identifies blocks as `SYSTEM_INSTRUCTION`, `USER_CONSTRAINT`, `FEW_SHOT_EXAMPLE`, or `DATA_CONTEXT`.
3.  **Instruction Optimizer (Hot Path)**:
    *   Input: Only the instructions & constraints (< 2k tokens usually).
    *   Engine: `llama-3.1-8b-instant` (Groq).
    *   Action: Rewrite for clarity, remove negatives, enforce canonical forms.
4.  **Heuristic Compressor**:
    *   Input: Large data blocks (up to 100k tokens).
    *   Action: Whitespace normalization, deduplication (MinHash equivalent), NO generative rewrite (too slow).
5.  **Prompt IR (Intermediate Representation)**: JSON structure holding the optimized state.

## 3. Prompt IR Structure
We do not operate on strings. We operate on this schema:

```json
{
  "meta": {
    "target_model": "gpt-4-turbo",
    "original_token_count": 5000,
    "optimized_token_count": 2000
  },
  "modules": [
    {
      "type": "IDENTITY",
      "content": "You are an expert Systems Engineer..."
    },
    {
      "type": "CONSTRAINTS",
      "items": ["Return valid JSON", "Do not apologize"]
    },
    {
      "type": "CONTEXT",
      "compression_method": "whitespace_normalization",
      "content_hash": "abc1234...",
      "content": "..."
    },
    {
      "type": "OUTPUT_FORMAT",
      "schema": "JSON"
    }
  ]
}
```

## 4. Implementation Plan

### Phase 1: Backend Core (Python)
- [ ] Implement `PromptIR` Pydantic models.
- [ ] Implement `GroqOptimizer` using `llama-3.1-8b-instant`.
- [ ] Implement `HeuristicCompressor` (rule-based).
- [ ] Build CLI for testing (`python main.py "fix this prompt..."`).

### Phase 2: API Layer
- [ ] Expose via FastAPI (`POST /optimize`).

### Phase 3: Frontend Extension
- [ ] Chrome Extension manifest.
- [ ] Content Script to intercept text areas.
- [ ] UI Popup for "Optimized" stats.

---

## 5. 100K -> 40K Compression Strategy
1.  **Static Analysis**: Remove stop words, repeated phrases in data.
2.  **Chain-of-Thought Reduction**: Collapse verbose CoT instructions into concise step-by-step directives.
3.  **Example Distillation**: Convert 10 few-shot examples into 1 generalized rule + 2 distinct examples.
