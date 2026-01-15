import * as vscode from 'vscode';
import * as http from 'http';
import * as https from 'https';
import { URL } from 'url';

export function activate(context: vscode.ExtensionContext) {
    console.log('Cosavu Universal is active.');

    // Status Bar
    const sb = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    sb.text = "$(sparkle) Cosavu (Univ)";
    sb.tooltip = "Optimize Prompt (Alt+O)";
    sb.command = 'cosavu.optimizeUniversal';
    sb.show();
    context.subscriptions.push(sb);

    let disposable = vscode.commands.registerCommand('cosavu.optimizeUniversal', async () => {
        vscode.window.setStatusBarMessage("Cosavu: Working...", 2000);

        let text = '';
        let originalClip = await vscode.env.clipboard.readText();

        // 1. Try Editor Selection
        const editor = vscode.window.activeTextEditor;
        if (editor && !editor.selection.isEmpty) {
            text = editor.document.getText(editor.selection);
        }

        // 2. Try Webview Capture (Aggressive)
        if (!text) {
            try {
                // Focus editor just in case
                await vscode.commands.executeCommand('editor.action.focus');
                // Select All & Copy
                await vscode.commands.executeCommand('editor.action.selectAll');
                await vscode.commands.executeCommand('editor.action.clipboardCopyAction');

                // Wait for clipboard
                await new Promise(r => setTimeout(r, 200));

                const clip = await vscode.env.clipboard.readText();
                if (clip && clip !== originalClip) {
                    text = clip;
                }
            } catch (e) { }
        }

        // 3. Fallback Input Box (If capture fails, we MUST fallback to manual input)
        if (!text) {
            text = await vscode.window.showInputBox({
                prompt: "Target not captured. Enter prompt manually:",
                placeHolder: "Type here..."
            }) || '';
        }

        if (!text) return; // User cancelled

        // OPTIMIZE
        await vscode.window.withProgress({
            location: vscode.ProgressLocation.Notification,
            title: "Cosavu Universal: Optimizing...",
            cancellable: false
        }, async () => {
            try {
                const config = vscode.workspace.getConfiguration('cosavu');
                const apiUrl = config.get<string>('apiUrl') || 'https://api.cosavu.com/optimize';

                const optimized = await optimizePrompt(apiUrl, text);

                // Copy to clipboard
                await vscode.env.clipboard.writeText(optimized);

                // FIRE ALL SEND COMMANDS
                // We don't know which IDE we are in, so we fire everything.

                // 1. Paste (Works if focus remains)
                try {
                    await vscode.commands.executeCommand('editor.action.clipboardPasteAction');
                } catch (e) { }

                // 2. Windsurf / Cascade Send
                safeExec('windsurf.cascade.acceptChatInput'); // Primary Windsurf
                safeExec('windsurf.cascade.submit');
                safeExec('codeium.action.submit'); // Sometimes used by underlying engine

                // 3. Cursor Send
                safeExec('aichat.action.submit');
                safeExec('composer.action.submit');
                safeExec('cursor.action.submit');

                // 4. VS Code Send
                safeExec('workbench.action.chat.send');
                safeExec('workbench.action.chat.submit');
                safeExec('interactive.acceptChanges');

                vscode.window.showInformationMessage("Cosavu: Optimized & Sent (Universal Mode)");

                // Cleanup Clipboard
                setTimeout(async () => {
                    if ((await vscode.env.clipboard.readText()) === optimized) {
                        await vscode.env.clipboard.writeText(originalClip);
                    }
                }, 3000);

            } catch (err: any) {
                vscode.window.showErrorMessage("Error: " + err.message);
            }
        });
    });

    context.subscriptions.push(disposable);
}

async function safeExec(cmd: string) {
    try { await vscode.commands.executeCommand(cmd); } catch (e) { }
}

function optimizePrompt(url: string, prompt: string): Promise<string> {
    return new Promise((resolve, reject) => {
        try {
            const urlObj = new URL(url);
            const body = JSON.stringify({ prompt, target_model: "gpt-4" });
            const req = (urlObj.protocol === 'https:' ? https : http).request({
                hostname: urlObj.hostname,
                port: urlObj.port || (urlObj.protocol === 'https:' ? 443 : 80),
                path: urlObj.pathname,
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) }
            }, (res) => {
                let d = '';
                res.on('data', c => d += c);
                res.on('end', () => {
                    if (res.statusCode && res.statusCode < 300) {
                        try {
                            const j = JSON.parse(d);
                            if (j.blocks) resolve(j.blocks.map((b: any) => b.content).join('\n\n'));
                            else resolve(j.optimized_prompt || j.content || d);
                        } catch { resolve(d); }
                    } else reject(new Error(d));
                });
            });
            req.on('error', reject);
            req.write(body);
            req.end();
        } catch (e) { reject(e); }
    });
}

export function deactivate() { }
