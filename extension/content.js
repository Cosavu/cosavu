// Cosavu Content Script - Small Button, BIG Icon, No Hover

let activeElement = null;
let floatBtn = null;
let popup = null;
let optimizedTextCache = "";
let isHoveringButton = false;

// SVG Icon - BIG (38px fills the small button)
const ICON_SVG_WHITE = `
<svg width="38" height="38" viewBox="0 0 634 675" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M316.5 415.25C338.097 415.25 356.347 407.691 371.249 392.573C386.151 377.455 393.818 359.097 394.25 337.5V259.75H316.5C294.903 260.182 276.545 267.849 261.427 282.751C246.309 297.653 238.75 315.903 238.75 337.5C238.75 359.097 246.309 377.455 261.427 392.573C276.545 407.691 294.903 415.25 316.5 415.25ZM301.274 393.545L360.882 340.416C362.826 338.688 363.366 336.636 362.502 334.26C361.638 331.885 359.91 330.481 357.319 330.049L310.669 325.514L338.529 286.963C339.177 285.883 339.555 284.857 339.663 283.885C339.771 282.913 339.393 281.995 338.529 281.131C337.665 280.051 336.585 279.565 335.29 279.673C333.994 279.781 332.806 280.267 331.726 281.131L272.442 334.26C270.498 335.988 269.958 338.04 270.822 340.416C271.686 342.791 273.413 344.195 276.005 344.627L322.655 349.163L294.471 387.714C293.823 388.793 293.499 389.819 293.499 390.791C293.499 391.763 293.931 392.681 294.795 393.545C295.659 394.409 296.684 394.841 297.872 394.841C299.06 394.841 300.194 394.409 301.274 393.545ZM316.5 441.167C304.405 441.167 293.013 439.277 282.322 435.497C271.632 431.718 261.859 426.373 253.004 419.462L235.186 437.279C233.891 438.575 232.433 439.547 230.813 440.195C229.193 440.843 227.519 441.167 225.792 441.167C222.12 441.167 219.042 439.925 216.559 437.441C214.075 434.958 212.833 431.88 212.833 428.208C212.833 426.481 213.157 424.807 213.805 423.187C214.453 421.567 215.425 420.109 216.721 418.814L234.538 400.996C227.627 392.141 222.282 382.368 218.503 371.678C214.723 360.987 212.833 349.594 212.833 337.5C212.833 308.56 222.876 284.047 242.961 263.961C263.047 243.876 287.56 233.833 316.5 233.833H420.167V337.5C420.167 366.44 410.124 390.953 390.038 411.039C369.953 431.124 345.44 441.167 316.5 441.167Z" fill="white"/>
</svg>`;

const ICON_SVG_BLACK = `
<svg width="38" height="38" viewBox="0 0 634 675" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M316.5 415.25C338.097 415.25 356.347 407.691 371.249 392.573C386.151 377.455 393.818 359.097 394.25 337.5V259.75H316.5C294.903 260.182 276.545 267.849 261.427 282.751C246.309 297.653 238.75 315.903 238.75 337.5C238.75 359.097 246.309 377.455 261.427 392.573C276.545 407.691 294.903 415.25 316.5 415.25ZM301.274 393.545L360.882 340.416C362.826 338.688 363.366 336.636 362.502 334.26C361.638 331.885 359.91 330.481 357.319 330.049L310.669 325.514L338.529 286.963C339.177 285.883 339.555 284.857 339.663 283.885C339.771 282.913 339.393 281.995 338.529 281.131C337.665 280.051 336.585 279.565 335.29 279.673C333.994 279.781 332.806 280.267 331.726 281.131L272.442 334.26C270.498 335.988 269.958 338.04 270.822 340.416C271.686 342.791 273.413 344.195 276.005 344.627L322.655 349.163L294.471 387.714C293.823 388.793 293.499 389.819 293.499 390.791C293.499 391.763 293.931 392.681 294.795 393.545C295.659 394.409 296.684 394.841 297.872 394.841C299.06 394.841 300.194 394.409 301.274 393.545ZM316.5 441.167C304.405 441.167 293.013 439.277 282.322 435.497C271.632 431.718 261.859 426.373 253.004 419.462L235.186 437.279C233.891 438.575 232.433 439.547 230.813 440.195C229.193 440.843 227.519 441.167 225.792 441.167C222.12 441.167 219.042 439.925 216.559 437.441C214.075 434.958 212.833 431.88 212.833 428.208C212.833 426.481 213.157 424.807 213.805 423.187C214.453 421.567 215.425 420.109 216.721 418.814L234.538 400.996C227.627 392.141 222.282 382.368 218.503 371.678C214.723 360.987 212.833 349.594 212.833 337.5C212.833 308.56 222.876 284.047 242.961 263.961C263.047 243.876 287.56 233.833 316.5 233.833H420.167V337.5C420.167 366.44 410.124 390.953 390.038 411.039C369.953 431.124 345.44 441.167 316.5 441.167Z" fill="black"/>
</svg>`;

function init() {
    createFloatButton();
    createPopup();

    document.addEventListener('focus', handleFocus, true);
    document.addEventListener('click', handleClick, true);
    document.addEventListener('input', handleInput, true);
}

function createFloatButton() {
    floatBtn = document.createElement('div');
    floatBtn.id = 'cosavu-float-btn';
    floatBtn.innerHTML = ICON_SVG_WHITE;

    // Minimalist button - positioned closer to corner
    floatBtn.style.cssText = `
        position: fixed !important;
        bottom: 24px !important;
        right: 24px !important;
        z-index: 2147483647 !important;
        width: 40px !important;
        height: 40px !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        background: #000 !important;
        border-radius: 50% !important;
        cursor: pointer !important;
        box-shadow: 0 2px 8px rgba(0,0,0,0.15) !important;
        opacity: 0 !important;
        pointer-events: none !important;
        transition: opacity 0.2s ease, transform 0.15s ease !important;
        border: 1px solid rgba(255,255,255,0.08) !important;
    `;

    document.body.appendChild(floatBtn);

    floatBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        optimizeCurrentInput();
    });

    floatBtn.addEventListener('mouseenter', () => { isHoveringButton = true; });
    floatBtn.addEventListener('mouseleave', () => { isHoveringButton = false; });
}

function createPopup() {
    popup = document.createElement('div');
    popup.id = 'cosavu-popup';
    popup.innerHTML = `
        <div id="cosavu-popup-header" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
            <div id="cosavu-popup-title" style="display:flex; align-items:center; gap:10px; font-weight:600; font-size:16px;">
                <div id="cosavu-logo-container" style="width:28px; height:28px; display:flex;">${ICON_SVG_BLACK}</div>
                <span>Save Energy</span>
            </div>
            <button id="cosavu-close-btn" style="background:none; border:none; cursor:pointer; font-size:24px; color:#888;">×</button>
        </div>
        <div id="cosavu-popup-body" style="font-size:13px; line-height:1.7; margin-bottom:20px; min-height:60px; max-height:300px; overflow-y:auto; white-space:pre-wrap;"></div>
        <div id="cosavu-popup-footer" style="display:none; justify-content:space-between; align-items:center; border-top:1px solid rgba(128,128,128,0.2); padding-top:16px;">
            <span id="cosavu-stats" style="font-size:11px; font-weight:500; opacity:0.7;"></span>
            <button id="cosavu-apply-btn" style="background:#fff; color:#000; border:none; padding:12px 24px; border-radius:40px; font-size:13px; font-weight:600; cursor:pointer;">Apply Fix</button>
        </div>
    `;

    popup.style.cssText = `
        position: fixed !important;
        bottom: 80px !important;
        right: 24px !important;
        z-index: 2147483647 !important;
        width: 340px !important;
        background: #000 !important;
        color: #fff !important;
        border-radius: 20px !important;
        box-shadow: 0 8px 32px rgba(0,0,0,0.25) !important;
        display: none !important;
        flex-direction: column !important;
        padding: 20px !important;
        font-family: 'Inter', -apple-system, sans-serif !important;
    `;

    document.body.appendChild(popup);

    const closeBtn = document.getElementById('cosavu-close-btn');
    const applyBtn = document.getElementById('cosavu-apply-btn');

    if (closeBtn) closeBtn.addEventListener('click', hidePopup);
    if (applyBtn) applyBtn.addEventListener('click', applyFix);
}

function updateTheme() {
    let isDark = true;
    const bodyBg = window.getComputedStyle(document.body).backgroundColor;
    const rgb = bodyBg.match(/\d+/g);
    if (rgb) {
        const brightness = (parseInt(rgb[0]) * 299 + parseInt(rgb[1]) * 587 + parseInt(rgb[2]) * 114) / 1000;
        isDark = brightness < 128;
    }

    if (document.documentElement.classList.contains('light') || document.body.classList.contains('light')) isDark = false;
    if (document.documentElement.dataset.theme === 'light') isDark = false;

    const logoContainer = document.getElementById('cosavu-logo-container');
    const applyBtn = document.getElementById('cosavu-apply-btn');
    const closeBtn = document.getElementById('cosavu-close-btn');

    if (isDark) {
        floatBtn.style.background = '#000';
        floatBtn.style.border = '1px solid rgba(255,255,255,0.1)';
        floatBtn.innerHTML = ICON_SVG_WHITE;
        popup.style.background = '#000';
        popup.style.color = '#fff';
        if (logoContainer) logoContainer.innerHTML = ICON_SVG_WHITE;
        if (applyBtn) {
            applyBtn.style.background = '#fff';
            applyBtn.style.color = '#000';
        }
        if (closeBtn) closeBtn.style.color = '#888';
    } else {
        floatBtn.style.background = '#fff';
        floatBtn.style.border = '1px solid #e0e0e0';
        floatBtn.innerHTML = ICON_SVG_BLACK;
        popup.style.background = '#fff';
        popup.style.color = '#000';
        if (logoContainer) logoContainer.innerHTML = ICON_SVG_BLACK;
        if (applyBtn) {
            applyBtn.style.background = '#000';
            applyBtn.style.color = '#fff';
        }
        if (closeBtn) closeBtn.style.color = '#666';
    }
}

function showButton() {
    updateTheme();
    floatBtn.style.opacity = '1';
    floatBtn.style.pointerEvents = 'auto';
}

function hideButton() {
    floatBtn.style.opacity = '0';
    floatBtn.style.pointerEvents = 'none';
}

function handleFocus(e) {
    if (isEditable(e.target)) {
        activeElement = e.target;
        showButton();
    }
}

function handleInput(e) {
    if (isEditable(e.target)) {
        activeElement = e.target;
        showButton();
    }
}

function handleClick(e) {
    if (popup.classList.contains('visible') && !popup.contains(e.target) && !floatBtn.contains(e.target)) {
        hidePopup();
    }
}

function isEditable(el) {
    if (!el) return false;
    const tag = el.tagName.toLowerCase();
    if (tag === 'input' && el.type === 'password') return false;
    return tag === 'textarea' || (tag === 'input' && el.type !== 'hidden') || el.isContentEditable;
}

function getText(el) {
    if (!el) return '';
    return (el.tagName.toLowerCase() === 'textarea' || el.tagName.toLowerCase() === 'input') ? el.value : el.innerText;
}

function setText(el, text) {
    if (el.tagName.toLowerCase() === 'textarea' || el.tagName.toLowerCase() === 'input') {
        el.value = text;
    } else {
        el.innerText = text;
    }
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
}

function hidePopup() {
    popup.classList.remove('visible');
    popup.style.display = 'none';
}

async function optimizeCurrentInput() {
    if (!activeElement) return;
    const text = getText(activeElement);
    if (!text || text.length < 5) return;

    popup.style.display = 'flex';
    popup.classList.add('visible');
    updateTheme();

    const body = document.getElementById('cosavu-popup-body');
    const footer = document.getElementById('cosavu-popup-footer');
    const stats = document.getElementById('cosavu-stats');

    footer.style.display = 'none';
    body.innerHTML = '<div style="width:24px; height:24px; border:3px solid rgba(128,128,128,0.2); border-top:3px solid currentColor; border-radius:50%; animation:cosavu-spin 0.8s linear infinite; margin:10px auto;"></div><div style="text-align:center; font-size:12px; margin-top:10px;">Optimizing...</div>';

    if (!document.getElementById('cosavu-spinner-style')) {
        const style = document.createElement('style');
        style.id = 'cosavu-spinner-style';
        style.textContent = '@keyframes cosavu-spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }';
        document.head.appendChild(style);
    }

    try {
        const res = await fetch("http://localhost:2026/optimize", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt: text })
        });
        const data = await res.json();

        optimizedTextCache = data.blocks ? data.blocks.map(b => b.content).join("\n\n") : (data.optimized_text || "Error");

        const reduction = data.total_original_tokens > 0
            ? (((data.total_original_tokens - data.total_optimized_tokens) / data.total_original_tokens) * 100).toFixed(1)
            : 0;

        body.innerHTML = `<div style="white-space: pre-wrap; font-size: 13px; max-height:300px; overflow-y:auto;">${optimizedTextCache}</div>`;
        stats.textContent = `Reduction: ${reduction}%`;
        footer.style.display = 'flex';
    } catch {
        body.innerHTML = `<div style="color:red; text-align:center;">Failed to connect to backend.</div>`;
    }
}

function applyFix() {
    if (activeElement && optimizedTextCache) {
        setText(activeElement, optimizedTextCache);
        hidePopup();
        hideButton();
    }
}

init();
