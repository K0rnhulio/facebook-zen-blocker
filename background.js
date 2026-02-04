const MAX_USAGE_SECONDS = 3 * 60; // 3 minutes
const COOLDOWN_MS = 3 * 60 * 60 * 1000; // 3 hours
const START_HOUR = 14; // 2 PM
const END_HOUR = 21; // 9 PM

let connectedPorts = new Set();
let timerInterval = null;

// Initialize state
chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.local.get(['remainingTime', 'cooldownUntil'], (result) => {
        if (result.remainingTime === undefined) {
            chrome.storage.local.set({ remainingTime: MAX_USAGE_SECONDS });
        }
        if (result.cooldownUntil === undefined) {
            chrome.storage.local.set({ cooldownUntil: 0 });
        }
    });
});

chrome.runtime.onConnect.addListener((port) => {
    if (port.name === 'facebook-zen-tracking') {
        connectedPorts.add(port);

        // Immediate check for this new port (do not decrement time)
        checkAndEnforce(false);

        // Start timer if not running
        if (!timerInterval) {
            timerInterval = setInterval(() => checkAndEnforce(true), 1000);
        }

        port.onDisconnect.addListener(() => {
            connectedPorts.delete(port);
            if (connectedPorts.size === 0) {
                if (timerInterval) clearInterval(timerInterval);
                timerInterval = null;
            }
        });
    }
});

function checkAndEnforce(isTick = true) {
    const now = new Date();
    const currentHour = now.getHours();

    // 1. Check Time Window (14:00 - 21:00)
    let timeWindowBlock = null;
    if (currentHour < START_HOUR || currentHour >= END_HOUR) {
        timeWindowBlock = `Facebook is only available between ${START_HOUR}:00 and ${END_HOUR}:00.`;
    }

    // 2. Check Cooldown and Usage
    chrome.storage.local.get(['remainingTime', 'cooldownUntil'], (data) => {
        const cooldownUntil = data.cooldownUntil || 0;
        let remainingTime = data.remainingTime;

        // If undefined, init defaults
        if (remainingTime === undefined) remainingTime = MAX_USAGE_SECONDS;

        const nowTs = Date.now();
        let status = { action: 'ALLOW' };
        let shouldUpdateStorage = false;

        // Priority 1: Time Window
        if (timeWindowBlock) {
            status = { action: 'BLOCK', reason: timeWindowBlock };
        }
        // Priority 2: Cooldown active
        else if (nowTs < cooldownUntil) {
            const minutesLeft = Math.ceil((cooldownUntil - nowTs) / 60000);
            status = {
                action: 'BLOCK',
                reason: `Usage limit reached. Available again in ${minutesLeft} minutes.`
            };
        }
        // Priority 3: Burning time
        else {
            if (remainingTime > 0) {
                if (isTick) {
                    remainingTime--;
                    shouldUpdateStorage = true;
                }
                status = { action: 'ALLOW', remaining: remainingTime };
            } else {
                // Time up!
                const newCooldown = nowTs + COOLDOWN_MS;
                chrome.storage.local.set({
                    cooldownUntil: newCooldown,
                    remainingTime: MAX_USAGE_SECONDS
                });
                status = {
                    action: 'BLOCK',
                    reason: `3 minutes usage limit reached. See you in 3 hours.`
                };
                // We already set storage above, no need to set remainingTime separately
                shouldUpdateStorage = false;
            }
        }

        if (shouldUpdateStorage) {
            chrome.storage.local.set({ remainingTime: remainingTime });
        }

        // Broadcast to all ports
        for (const port of connectedPorts) {
            try {
                port.postMessage(status);
            } catch (e) {
                console.error("Failed to post message", e);
                connectedPorts.delete(port);
            }
        }
    });
}
