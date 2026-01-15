"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deactivate = exports.activate = void 0;
const vscode = require("vscode");
const http = require("http");
const https = require("https");
const url_1 = require("url");
function activate(context) {
    console.log('Cosavu Universal is active.');
    // Status Bar
    const sb = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    sb.text = "$(sparkle) Cosavu (Univ)";
    sb.tooltip = "Optimize Prompt (Alt+O)";
    sb.command = 'cosavu.optimizeUniversal';
    sb.show();
    context.subscriptions.push(sb);
    let disposable = vscode.commands.registerCommand('cosavu.optimizeUniversal', () => __awaiter(this, void 0, void 0, function* () {
        vscode.window.setStatusBarMessage("Cosavu: Working...", 2000);
        let text = '';
        let originalClip = yield vscode.env.clipboard.readText();
        // 1. Try Editor Selection
        const editor = vscode.window.activeTextEditor;
        if (editor && !editor.selection.isEmpty) {
            text = editor.document.getText(editor.selection);
        }
        // 2. Try Webview Capture (Aggressive)
        if (!text) {
            try {
                // Focus editor just in case
                yield vscode.commands.executeCommand('editor.action.focus');
                // Select All & Copy
                yield vscode.commands.executeCommand('editor.action.selectAll');
                yield vscode.commands.executeCommand('editor.action.clipboardCopyAction');
                // Wait for clipboard
                yield new Promise(r => setTimeout(r, 200));
                const clip = yield vscode.env.clipboard.readText();
                if (clip && clip !== originalClip) {
                    text = clip;
                }
            }
            catch (e) { }
        }
        // 3. Fallback Input Box (If capture fails, we MUST fallback to manual input)
        if (!text) {
            text = (yield vscode.window.showInputBox({
                prompt: "Target not captured. Enter prompt manually:",
                placeHolder: "Type here..."
            })) || '';
        }
        if (!text)
            return; // User cancelled
        // OPTIMIZE
        yield vscode.window.withProgress({
            location: vscode.ProgressLocation.Notification,
            title: "Cosavu Universal: Optimizing...",
            cancellable: false
        }, () => __awaiter(this, void 0, void 0, function* () {
            try {
                const config = vscode.workspace.getConfiguration('cosavu');
                const apiUrl = config.get('apiUrl') || 'https://api.cosavu.com/optimize';
                const optimized = yield optimizePrompt(apiUrl, text);
                // Copy to clipboard
                yield vscode.env.clipboard.writeText(optimized);
                // FIRE ALL SEND COMMANDS
                // We don't know which IDE we are in, so we fire everything.
                // 1. Paste (Works if focus remains)
                try {
                    yield vscode.commands.executeCommand('editor.action.clipboardPasteAction');
                }
                catch (e) { }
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
                setTimeout(() => __awaiter(this, void 0, void 0, function* () {
                    if ((yield vscode.env.clipboard.readText()) === optimized) {
                        yield vscode.env.clipboard.writeText(originalClip);
                    }
                }), 3000);
            }
            catch (err) {
                vscode.window.showErrorMessage("Error: " + err.message);
            }
        }));
    }));
    context.subscriptions.push(disposable);
}
exports.activate = activate;
function safeExec(cmd) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield vscode.commands.executeCommand(cmd);
        }
        catch (e) { }
    });
}
function optimizePrompt(url, prompt) {
    return new Promise((resolve, reject) => {
        try {
            const urlObj = new url_1.URL(url);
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
                            if (j.blocks)
                                resolve(j.blocks.map((b) => b.content).join('\n\n'));
                            else
                                resolve(j.optimized_prompt || j.content || d);
                        }
                        catch (_a) {
                            resolve(d);
                        }
                    }
                    else
                        reject(new Error(d));
                });
            });
            req.on('error', reject);
            req.write(body);
            req.end();
        }
        catch (e) {
            reject(e);
        }
    });
}
function deactivate() { }
exports.deactivate = deactivate;
//# sourceMappingURL=extension.js.map