/**
 * Plays a short payment success chime using the Web Audio API.
 * No external files required.
 */
const playPaymentSuccess = () => {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();

        // Notes for a short "ding-ding-ding" ascending chime
        const notes = [
            { freq: 523.25, start: 0.0, dur: 0.18 },  // C5
            { freq: 659.25, start: 0.18, dur: 0.18 },  // E5
            { freq: 783.99, start: 0.36, dur: 0.28 },  // G5
            { freq: 1046.5, start: 0.62, dur: 0.45 },  // C6 (long)
        ];

        notes.forEach(({ freq, start, dur }) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, ctx.currentTime + start);

            gain.gain.setValueAtTime(0, ctx.currentTime + start);
            gain.gain.linearRampToValueAtTime(0.4, ctx.currentTime + start + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(ctx.currentTime + start);
            osc.stop(ctx.currentTime + start + dur);
        });

        // Auto-close context after sound finishes
        setTimeout(() => ctx.close(), 1500);
    } catch (e) {
        // Silently ignore if Audio API is unavailable
    }
};

export default playPaymentSuccess;
