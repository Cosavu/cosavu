from enum import Enum
from typing import List, Optional
from pydantic import BaseModel, Field

class BlockType(str, Enum):
    IDENTITY = "IDENTITY"
    CONTEXT = "CONTEXT"
    INSTRUCTION = "INSTRUCTION"
    CONSTRAINT = "CONSTRAINT"
    EXAMPLE = "EXAMPLE"
    OUTPUT_FORMAT = "OUTPUT_FORMAT"

class PromptBlock(BaseModel):
    block_type: BlockType
    content: str
    original_tokens: int = 0
    optimized_tokens: int = 0
    is_compressed: bool = False

class PromptIR(BaseModel):
    original_text: str = Field(..., description="Raw input prompt")
    blocks: List[PromptBlock] = []
    
    total_original_tokens: int = 0
    total_optimized_tokens: int = 0
    latency_ms: float = 0.0
    
    def reassemble(self) -> str:
        return "\n\n".join([b.content for b in self.blocks])
