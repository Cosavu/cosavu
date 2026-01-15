# Cosavu Universal (Open VSX Edition)

This is the **Universal** version of the Cosavu Optimizer, specifically designed for compatibility with non-standard VS Code forks like:
- **Windsurf (Cascade)**
- **Cursor**
- **VSCodium**

## Features

- **Universal Send**: Automatically detects and triggers "Submit" commands for Windsurf (`windsurf.cascade.acceptChatInput`) and Cursor (`aichat.action.submit`).
- **Robust Capture**: Aggressively captures text from custom webview inputs used by these AI editors.
- **Fallback Input**: Guaranteed to work via a pop-up input box if direct capture fails.

## Usage

1. **Alt + O** (Universal Shortcut)
   - Triggers optimization on selected text or the focused chat input.
2. **Right-Click**
   - Use "Cosavu: Optimize (Universal)" in editor context menus.

## Configuration

- `cosavu.apiUrl`: Set your custom optimization endpoint.

---
**Note:** This extension is published to Open VSX specifically for users of alternate IDEs.
