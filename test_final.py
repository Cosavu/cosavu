import asyncio
import os
from backend.core.optimizer import PromptOptimizer
from dotenv import load_dotenv

async def test_optimizer():
    load_dotenv()
    optimizer = PromptOptimizer()
    test_prompt = """
    SYSTEM: You are a helpful AI assistant.
    INSTRUCTION: Please write a very long essay about the history of Rome, but make it extremely concise and only use 100 words. 
    Ensure you cover the founding by Romulus, the Republic era, the Empire era, and finally the fall.
    DO NOT use any complex words.
    OUTPUT FORMAT: Return as a numbered list of paragraphs.
    """
    print("Processing prompt...")
    result = await optimizer.process(test_prompt)
    print(f"Original Tokens: {result.total_original_tokens}")
    print(f"Optimized Tokens: {result.total_optimized_tokens}")
    print(f"Latency: {result.latency_ms:.2f}ms")
    print("\nOptimized Output:\n")
    print(result.reassemble())

if __name__ == "__main__":
    asyncio.run(test_optimizer())
