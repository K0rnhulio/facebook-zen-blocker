let port = null;

function connectToBackground() {
    if (port) return;
    try {
        port = chrome.runtime.connect({ name: 'facebook-zen-tracking' });
        port.onMessage.addListener(handleMessage);
        port.onDisconnect.addListener(() => {
            port = null;
            // Try reconnecting after a bit if page is still visible?
            setTimeout(connectToBackground, 1000);
        });
    } catch (e) {
        console.error('Connection failed', e);
    }
}

function handleMessage(msg) {
    if (msg.action === 'BLOCK') {
        showOverlay(msg.reason);
        updateTimerDisplay(0, true);
    } else if (msg.action === 'ALLOW') {
        removeOverlay();
        if (msg.remaining !== undefined) {
            updateTimerDisplay(msg.remaining, false);
        }
    }
}

function showOverlay(reason) {
    let overlay = document.getElementById('zen-blocker-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'zen-blocker-overlay';
        document.body.appendChild(overlay);

        // Ensure scroll disabling stays active
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
    }

    // Update content
    overlay.innerHTML = `
        <h1>Facebook is Blocked</h1>
        <p>${reason}</p>
        <p style="margin-top: 20px; font-size: 0.9em; opacity: 0.8">
            Usage allowed: 3 minutes max<br>
            Time Window: 14:00 - 21:00
        </p>
    `;

    // Nuke the main specific content to be sure (optional, but safer)
    // const main = document.querySelector('[role="main"]');
    // if (main) main.style.display = 'none';
}

function removeOverlay() {
    const overlay = document.getElementById('zen-blocker-overlay');
    if (overlay) {
        overlay.remove();
    }
    // Note: We do NOT restore scroll because the user requested: 
    // "Also it dont allows me to scroll on facebook to avoid doomscrolling."
    // So we keep overflow: hidden.
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
}



// Initial setup
// Force scroll disable immediately
const style = document.createElement('style');
style.textContent = `
    html, body { overflow: hidden !important; height: 100vh !important; }
`;
(document.head || document.documentElement).appendChild(style);

// Connect
connectToBackground();

// Periodically check/enforce scroll lock
setInterval(() => {
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
}, 1000);

// Aggressive Scroll Disabling
function preventDefault(e) {
    e.preventDefault();
    e.stopPropagation();
    return false;
}

const scrollKeys = { 37: 1, 38: 1, 39: 1, 40: 1, 32: 1, 33: 1, 34: 1, 35: 1, 36: 1 };

function preventDefaultForScrollKeys(e) {
    if (scrollKeys[e.keyCode]) {
        preventDefault(e);
        return false;
    }
}

// Modern Chrome/Firefox requires { passive: false } to block wheel/touch
const supportsPassive = (() => {
    let supportsPassive = false;
    try {
        window.addEventListener("test", null, Object.defineProperty({}, 'passive', {
            get: function () { supportsPassive = true; }
        }));
    } catch (e) { }
    return supportsPassive;
})();

const wheelOpt = supportsPassive ? { passive: false } : false;
const wheelEvent = 'onwheel' in document.createElement('div') ? 'wheel' : 'mousewheel';

window.addEventListener('DOMMouseScroll', preventDefault, false); // older FF
window.addEventListener(wheelEvent, preventDefault, wheelOpt); // modern desktop
window.addEventListener('touchmove', preventDefault, wheelOpt); // mobile
window.addEventListener('keydown', preventDefaultForScrollKeys, false);

