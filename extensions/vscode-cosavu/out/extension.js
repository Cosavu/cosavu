"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deactivate = exports.activate = void 0;
const vscode = require("vscode");
const http = require("http");
const https = require("https");
const url_1 = require("url");
function activate(context) {
    console.log('Cosavu Developer is now active!');
    let optimizeCommand = vscode.commands.registerCommand('cosavu.optimizeAndSend', async () => {
        // Immediate Feedback so user knows keybind worked
        vscode.window.setStatusBarMessage("$(sync~spin) Cosavu: Working...", 2000);
        let textToOptimize = '';
        let originalClipboard = await vscode.env.clipboard.readText();
        const editor = vscode.window.activeTextEditor;
        // 1. Editor Selection
        if (editor && !editor.selection.isEmpty) {
            textToOptimize = editor.document.getText(editor.selection);
        }
        // 2. Webview / Input Capture
        if (!textToOptimize || textToOptimize.trim() === '') {
            // Try capture sequence
            try {
                // We attempt to focus the editor/input first just in case
                // For webviews, this "selectAll" often works if focus is already there
                await vscode.commands.executeCommand('editor.action.selectAll');
                await vscode.commands.executeCommand('editor.action.clipboardCopyAction');
                // Wait for clipboard update
                await new Promise(r => setTimeout(r, 250));
                const snatched = await vscode.env.clipboard.readText();
                if (snatched && snatched.trim() !== '' && snatched !== originalClipboard) {
                    textToOptimize = snatched;
                }
            }
            catch (e) {
                console.error("Capture failed", e);
            }
        }
        // 3. Fallback: Use Clipboard Content (User manually copied)
        if (!textToOptimize || textToOptimize.trim() === '') {
            textToOptimize = originalClipboard;
        }
        // 4. EMERGENCY FALLBACK: Input Box
        // If we still have nothing, show an input box so the user isn't left hanging.
        if (!textToOptimize || textToOptimize.trim() === '') {
            const input = await vscode.window.showInputBox({
                prompt: "Cosavu: Could not auto-capture. Paste or type your prompt here.",
                placeHolder: "Type your prompt..."
            });
            if (input && input.trim() !== '') {
                textToOptimize = input;
            }
            else {
                vscode.window.showErrorMessage('Cosavu: No prompt provided.');
                return;
            }
        }
        await optimizeAndSend(textToOptimize, originalClipboard);
    });
    const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusBarItem.text = "$(sparkle) Cosavu";
    statusBarItem.tooltip = "Optimize & Send (Right-click in Chat or use Alt+O)";
    statusBarItem.command = 'cosavu.optimizeAndSend';
    statusBarItem.show();
    context.subscriptions.push(optimizeCommand, statusBarItem);
}
exports.activate = activate;
async function optimizeAndSend(promptText, originalClipboard) {
    await vscode.window.withProgress({
        location: vscode.ProgressLocation.Window,
        title: "Cosavu",
    }, async (progress) => {
        progress.report({ message: "Optimizing..." });
        try {
            const config = vscode.workspace.getConfiguration('cosavu');
            const apiUrl = config.get('apiUrl') || 'https://api.cosavu.com/optimize';
            const optimized = await optimizePrompt(apiUrl, promptText);
            // 1. Copy Optimized
            await vscode.env.clipboard.writeText(optimized);
            const safeExec = async (cmd, args) => {
                try {
                    await vscode.commands.executeCommand(cmd, args);
                }
                catch (e) { }
            };
            progress.report({ message: "Sending..." });
            // 2. Paste Logic
            await safeExec('editor.action.selectAll');
            await safeExec('editor.action.clipboardPasteAction');
            // 3. Send Logic (All known IDs)
            // VS Code
            await safeExec('workbench.action.chat.open', { query: optimized });
            await safeExec('workbench.action.chat.send');
            await safeExec('workbench.action.chat.submit');
            // Windsurf / Cascade
            await safeExec('windsurf.cascade.acceptChatInput');
            await safeExec('windsurf.cascade.submit');
            await safeExec('codeium.action.submit');
            // Cursor
            await safeExec('aichat.action.submit');
            await safeExec('composer.action.submit');
            await safeExec('cursor.action.submit');
            // Generic
            await safeExec('interactive.acceptChanges');
            vscode.window.setStatusBarMessage("Cosavu: Sent!", 3000);
            // 4. Cleanup
            setTimeout(async () => {
                const cur = await vscode.env.clipboard.readText();
                if (cur === optimized)
                    await vscode.env.clipboard.writeText(originalClipboard);
            }, 2000);
        }
        catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            vscode.window.showErrorMessage(`Cosavu Error: ${message}`);
            await vscode.env.clipboard.writeText(originalClipboard);
        }
    });
}
function optimizePrompt(url, prompt) {
    return new Promise((resolve, reject) => {
        const urlObj = new url_1.URL(url);
        const body = JSON.stringify({ prompt: prompt, target_model: "gpt-4" });
        const options = {
            hostname: urlObj.hostname,
            port: urlObj.port || (urlObj.protocol === 'https:' ? 443 : 80),
            path: urlObj.pathname,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(body)
            }
        };
        const req = (urlObj.protocol === 'https:' ? https : http).request(options, (res) => {
            let data = '';
            res.on('data', c => data += c.toString());
            res.on('end', () => {
                if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
                    try {
                        const j = JSON.parse(data);
                        if (j.blocks)
                            resolve(j.blocks.map((b) => b.content).join('\n\n'));
                        else
                            resolve(j.optimized_prompt || j.content || data);
                    }
                    catch {
                        resolve(data);
                    }
                }
                else
                    reject(new Error(`API ${res.statusCode}`));
            });
        });
        req.on('error', e => reject(e));
        req.write(body);
        req.end();
    });
}
function deactivate() { }
exports.deactivate = deactivate;
//# sourceMappingURL=extension.js.map