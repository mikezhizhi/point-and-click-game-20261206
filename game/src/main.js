// The Clockwork Attic — boot: canvas setup, game loop, input wiring, shot presets.
// One clear job: start the game and keep it drawing.

import { LINES } from './config.js';
import { freshState, say } from './state.js';
import { render } from './render.js';
import { handleClick, handleHover } from './input.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');

let state = freshState();

// A fixed seed keeps the dust and the owl's blink identical between runs;
// ?seed= is read but the scene is deterministic enough without it.
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  applyShot(state, shot);
} else {
  say(state, LINES.intro);
}

// Mouse position in the game's 1280x720 space, whatever the window size.
function toGameCoords(event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = 1280 / rect.width;
  const scaleY = 720 / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

canvas.addEventListener('click', (event) => {
  const { x, y } = toGameCoords(event);
  const next = handleClick(state, x, y);
  if (next !== state) state = next;
});

canvas.addEventListener('mousemove', (event) => {
  const { x, y } = toGameCoords(event);
  handleHover(state, x, y);
});

canvas.addEventListener('mouseleave', () => {
  state.hoverHotspot = null;
  state.hoverSlot = -1;
});

// Keyboard: number keys 1-4 arm inventory items, Escape clears the selection.
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') state.selected = null;
  const n = Number.parseInt(event.key, 10);
  if (n >= 1 && n <= state.inventory.length) {
    const id = state.inventory[n - 1];
    state.selected = state.selected === id ? null : id;
  }
});

let last = performance.now();
function frame(now) {
  state.t = (now - last) / 1000 + (state.t || 0);
  // Keep the animation clock bounded so a long session never overflows it.
  if (state.t > 3600) state.t = 0;
  last = now;
  render(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Expose the state for debugging and for the screenshot harness.
window.__attic = { get state() { return state; } };
