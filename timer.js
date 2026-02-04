function updateTimerDisplay(remainingSeconds, isBlocked) {
    let timerEl = document.getElementById('zen-timer-display');

    if (isBlocked) {
        if (timerEl) timerEl.remove();
        return;
    }

    if (!timerEl) {
        timerEl = document.createElement('div');
        timerEl.id = 'zen-timer-display';
        document.body.appendChild(timerEl);
    }

    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;
    timerEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;

    // Add warning color if low
    if (remainingSeconds < 30) {
        timerEl.style.color = '#ff4444';
        timerEl.style.animation = 'pulse 1s infinite';
    } else {
        timerEl.style.color = '#ffffff';
        timerEl.style.animation = 'none';
    }
}
