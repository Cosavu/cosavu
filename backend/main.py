import os
import asyncio
import argparse
import sys
from rich.console import Console
from rich.panel import Panel
from rich.table import Table
from backend.core.optimizer import PromptOptimizer
from dotenv import load_dotenv

load_dotenv()

console = Console()

async def main():
    parser = argparse.ArgumentParser(description="Prompt Optimization Engine CLI")
    parser.add_argument("prompt", nargs="?", help="Prompt text to optimize", default=None)
    parser.add_argument("--file", help="Path to text file containing prompt")
    args = parser.parse_args()

    api_key = os.environ.get("GROQ_API_KEY")
    if not api_key:
        # Try to find it in previous env vars if user set it in session
        # For now, just error
        console.print("[red]Error: GROQ_API_KEY environment variable not set.[/red]")
        console.print("Please set it in .env or environment specific.")
        return

    input_text = ""
    if args.file:
        try:
            with open(args.file, "r", encoding="utf-8") as f:
                input_text = f.read()
        except FileNotFoundError:
            console.print(f"[red]File not found: {args.file}[/red]")
            return
    elif args.prompt:
        input_text = args.prompt
    else:
        # Interactive mode
        console.print("[bold yellow]Interactive Mode - Type your prompt below (Ctrl+C to exit)[/bold yellow]")
        while True:
            console.print("\n[bold green]Enter Prompt:[/bold green] (Press Enter twice to submit)")
            lines = []
            try:
                while True:
                    line = input()
                    if not line:
                        break
                    lines.append(line)
            except EOFError:
                break
            except KeyboardInterrupt:
                return

            input_text = "\n".join(lines)
            if not input_text.strip():
                continue

            await process_prompt(input_text, api_key)

    if input_text and (args.file or args.prompt):
        await process_prompt(input_text, api_key)

async def process_prompt(input_text: str, api_key: str):
    console.print(f"[bold blue]Optimizing...[/bold blue] (Length: {len(input_text)} chars)")
    optimizer = PromptOptimizer()
    ir = await optimizer.process(input_text)
    
    # Display Result
    table = Table(title="Optimization Results")
    table.add_column("Metric", style="cyan")
    table.add_column("Value", style="magenta")
    
    table.add_row("Original Tokens (est)", str(ir.total_original_tokens))
    table.add_row("Optimized Tokens (est)", str(ir.total_optimized_tokens))
    
    saved = ir.total_original_tokens - ir.total_optimized_tokens
    reduction_pct = (saved / ir.total_original_tokens) * 100 if ir.total_original_tokens > 0 else 0
    
    table.add_row("Reduction", f"{reduction_pct:.1f}%")
    table.add_row("Time", f"{ir.latency_ms:.0f}ms")
    
    console.print(table)
    console.print(Panel(ir.reassemble(), title="[bold green]Optimized Prompt[/bold green]", expand=False))

if __name__ == "__main__":
    try:
        if sys.platform == 'win32':
             asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())
        asyncio.run(main())
    except KeyboardInterrupt:
        pass
