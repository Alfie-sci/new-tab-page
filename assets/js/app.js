// Clean up any previously cached background data
try {
    localStorage.removeItem('helium_bg');
} catch (e) {}

const updateClock = () => {
    const clockEl = document.getElementById('clock');
    const dateEl = document.getElementById('date');
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');

    if (clockEl) {
        clockEl.textContent = '';
        const digits = [h[0], h[1], ':', m[0], m[1]];
        let numIndex = 0;
        digits.forEach(char => {
            if (char === ':') {
                const colon = document.createElement('span');
                colon.className = 'colon';
                colon.textContent = ':';
                clockEl.appendChild(colon);
            } else {
                const span = document.createElement('span');
                span.textContent = char;
                if (numIndex % 2 === 1) {
                    span.className = 'num-alt';
                }
                clockEl.appendChild(span);
                numIndex++;
            }
        });
    }

    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    const dateStr = now.toLocaleDateString('en-US', options);
    if (dateEl && dateEl.textContent !== dateStr) dateEl.textContent = dateStr;
};

document.addEventListener('DOMContentLoaded', () => {
    updateClock();
    setInterval(updateClock, 1000);
});