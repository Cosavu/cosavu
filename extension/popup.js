document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('prompt-input');
    const submitBtn = document.getElementById('submit-btn');
    const inputResults = document.getElementById('prompt-input-results');
    const submitBtnResults = document.getElementById('submit-btn-results');
    const emptyState = document.getElementById('empty-state');
    const resultsView = document.getElementById('results-view');
    const originalContent = document.getElementById('original-content');
    const improvedContent = document.getElementById('improved-content');
    const statsBadge = document.getElementById('stats-badge');

    // Handle Enter key for main input
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            optimizePrompt(input);
        }
    });

    submitBtn.addEventListener('click', () => optimizePrompt(input));

    // Handle Enter key for results input
    if (inputResults) {
        inputResults.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                optimizePrompt(inputResults);
            }
        });
    }

    if (submitBtnResults) {
        submitBtnResults.addEventListener('click', () => optimizePrompt(inputResults));
    }

    async function optimizePrompt(inputElement) {
        const text = inputElement.value.trim();
        if (!text) return;

        // UI Loading State
        inputElement.value = "";
        inputElement.placeholder = "Optimizing...";
        inputElement.disabled = true;

        // Show results view
        emptyState.style.display = 'none';
        resultsView.classList.remove('hidden');

        originalContent.textContent = text;
        improvedContent.innerHTML = '<span class="loading-dots">Thinking</span>';
        statsBadge.textContent = "";

        try {
            const response = await fetch("http://localhost:2026/optimize", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt: text })
            });

            if (!response.ok) {
                throw new Error("Backend error");
            }

            const data = await response.json();

            // Reconstruct text
            let optimizedText = "";
            if (data.blocks) {
                optimizedText = data.blocks.map(b => b.content).join("\n\n");
            } else {
                optimizedText = "Error parsing response structure.";
            }

            // Stats
            const saved = data.total_original_tokens - data.total_optimized_tokens;
            const reduction = data.total_original_tokens > 0
                ? ((saved / data.total_original_tokens) * 100).toFixed(1)
                : 0;

            // Update UI
            improvedContent.textContent = optimizedText;
            statsBadge.textContent = `⚡ ${reduction}% reduction · ${saved} tokens saved`;

        } catch (err) {
            console.error(err);
            improvedContent.textContent = "Failed to connect. Is the server running?";
        } finally {
            inputElement.disabled = false;
            inputElement.placeholder = "Optimize another prompt...";
            inputElement.focus();
        }
    }
});
