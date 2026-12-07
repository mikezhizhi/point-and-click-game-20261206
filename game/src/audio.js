// The Clockwork Attic — sound: tiny WebAudio bleeps, chimes and a music-box win.
// One clear job: all audio lives here; every call is safe before any user gesture.

let ctx = null;
let tickTimer = null;

function audio() {
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq, at, dur, type = 'sine', vol = 0.12) {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(vol, at + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(at);
  osc.stop(at + dur + 0.05);
}

export function clickSound() {
  const ac = audio();
  if (!ac) return;
  tone(660, ac.currentTime, 0.08, 'triangle', 0.08);
  tone(990, ac.currentTime + 0.05, 0.07, 'triangle', 0.05);
}

export function pickupSound() {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  [523, 659, 784].forEach((f, i) => tone(f, t + i * 0.07, 0.16, 'sine', 0.1));
}

export function chimeSound() {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, t + i * 0.12, 0.5, 'sine', 0.09));
}

export function winMelody() {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  const notes = [523, 659, 784, 1047, 784, 1047, 1319, 1047];
  notes.forEach((f, i) => tone(f, t + i * 0.22, 0.55, 'sine', 0.09));
  notes.forEach((f, i) => tone(f * 2, t + i * 0.22, 0.3, 'triangle', 0.03));
}

export function startTicking() {
  const ac = audio();
  if (!ac || tickTimer !== null) return;
  let high = true;
  tickTimer = window.setInterval(() => {
    const t = ac.currentTime;
    tone(high ? 1200 : 900, t, 0.04, 'square', 0.03);
    high = !high;
  }, 500);
}

export function stopTicking() {
  if (tickTimer !== null) {
    window.clearInterval(tickTimer);
    tickTimer = null;
  }
}
