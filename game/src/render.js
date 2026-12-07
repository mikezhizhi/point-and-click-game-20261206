// The Clockwork Attic — rendering: compose the scene, the UI strip and the dialogue.
// One clear job: turn state into pixels each frame.

import { DIALOGUE_BOX, HOTSPOTS, INVENTORY_BAR, ITEMS, WIN_SUB, WIN_TITLE } from './config.js';
import { currentLine } from './state.js';
import { drawChest, drawClock, drawOwl, drawPip, drawRoom, drawWindow, drawWorkbench, drawGear } from './art.js';

function slotRect(i) {
  const size = 46, gap = 12;
  const total = 4 * size + 3 * gap;
  const x0 = (1280 - total) / 2;
  return { x: x0 + i * (size + gap), y: INVENTORY_BAR.y + 5, w: size, h: size };
}

function drawItemIcon(ctx, id, x, y, size) {
  const cx = x + size / 2, cy = y + size / 2;
  if (id === 'key') {
    ctx.strokeStyle = '#e8c25a';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx - 8, cy, 10, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 2, cy); ctx.lineTo(cx + 20, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 14, cy); ctx.lineTo(cx + 14, cy + 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 20, cy); ctx.lineTo(cx + 20, cy + 8); ctx.stroke();
  } else if (id === 'watch') {
    ctx.fillStyle = '#c8ccd4';
    ctx.beginPath(); ctx.arc(cx, cy, 15, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a6d2f';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, 15, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#f2e7c8';
    ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2c1e08';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 6, cy + 2); ctx.stroke();
    ctx.fillStyle = '#c9a24a';
    ctx.fillRect(cx - 3, cy - 22, 6, 8);
  } else if (id === 'gear') {
    drawGear(ctx, cx, cy, 15, '#c9a24a', 0.4);
  }
}

export function drawInventory(ctx, state) {
  ctx.fillStyle = '#1d1206';
  ctx.fillRect(INVENTORY_BAR.x, INVENTORY_BAR.y, INVENTORY_BAR.w, INVENTORY_BAR.h);
  ctx.fillStyle = '#b08d3e';
  ctx.fillRect(INVENTORY_BAR.x, INVENTORY_BAR.y, INVENTORY_BAR.w, 2);
  ctx.fillStyle = '#c9a86a';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Inventory', 24, INVENTORY_BAR.y + 34);
  for (let i = 0; i < 4; i++) {
    const r = slotRect(i);
    const filled = i < state.inventory.length;
    const id = filled ? state.inventory[i] : null;
    const selected = filled && state.selected === id;
    const hovered = state.hoverSlot === i;
    ctx.fillStyle = selected ? '#4a3410' : '#2c1e08';
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = selected ? '#ffd76a' : hovered ? '#c9a24a' : '#6b4a26';
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.strokeRect(r.x + 1, r.y + 1, r.w - 2, r.h - 2);
    if (filled) {
      drawItemIcon(ctx, id, r.x, r.y, r.w);
    }
  }
  // item names sit on the bar's bottom edge, under their slots
  ctx.fillStyle = '#e8dcc0';
  ctx.font = '11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  for (let i = 0; i < state.inventory.length; i++) {
    const r = slotRect(i);
    ctx.fillText(ITEMS[state.inventory[i]].name, r.x + r.w / 2, INVENTORY_BAR.y + 65);
  }
  if (state.selected) {
    ctx.fillStyle = '#ffd76a';
    ctx.font = 'italic 13px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${ITEMS[state.selected].name} selected — click where to use it`, 1256, INVENTORY_BAR.y + 34);
  }
}

export function drawDialogue(ctx, state) {
  const line = currentLine(state);
  if (!line) return;
  const [speaker, text] = line;
  const b = DIALOGUE_BOX;
  ctx.fillStyle = 'rgba(16,10,5,0.92)';
  ctx.fillRect(b.x, b.y, b.w, b.h);
  ctx.strokeStyle = '#c9a24a';
  ctx.lineWidth = 2;
  ctx.strokeRect(b.x + 1, b.y + 1, b.w - 2, b.h - 2);
  ctx.fillStyle = speaker === 'Brassbeak' ? '#ffd76a' : '#8fd0a0';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(speaker, b.x + 18, b.y + 12);
  ctx.fillStyle = '#f2e7c8';
  ctx.font = '17px Georgia, serif';
  wrapText(ctx, text, b.x + 18, b.y + 38, b.w - 36, 24);
  ctx.fillStyle = '#c9a86a';
  ctx.font = 'italic 12px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('click to continue ▸', b.x + b.w - 14, b.y + b.h - 20);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, cy);
}

export function drawHotspotHints(ctx, state) {
  const hs = state.hoverHotspot;
  if (!hs) return;
  const spot = HOTSPOTS.find((h) => h.id === hs);
  if (!spot) return;
  // soft glow on the hovered hotspot
  ctx.save();
  ctx.strokeStyle = 'rgba(255,215,106,0.9)';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(spot.x, spot.y, spot.w, spot.h);
  ctx.restore();
  // label above the cursor area
  ctx.font = 'italic 15px Georgia, serif';
  const label = spot.label;
  const w = ctx.measureText(label).width + 24;
  const lx = Math.min(Math.max(spot.x + spot.w / 2 - w / 2, 8), 1280 - w - 8);
  const ly = Math.max(spot.y - 34, 8);
  ctx.fillStyle = 'rgba(16,10,5,0.9)';
  ctx.fillRect(lx, ly, w, 26);
  ctx.strokeStyle = '#c9a24a';
  ctx.lineWidth = 1;
  ctx.strokeRect(lx, ly, w, 26);
  ctx.fillStyle = '#ffd76a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, lx + w / 2, ly + 14);
}

export function drawToast(ctx, state) {
  if (!state.toast || Date.now() > state.toastUntil) return;
  ctx.font = 'italic 15px Georgia, serif';
  const w = ctx.measureText(state.toast).width + 28;
  ctx.fillStyle = 'rgba(16,10,5,0.9)';
  ctx.fillRect((1280 - w) / 2, 44, w, 30);
  ctx.strokeStyle = '#c9a24a';
  ctx.strokeRect((1280 - w) / 2, 44, w, 30);
  ctx.fillStyle = '#f2e7c8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(state.toast, 640, 60);
}

export function drawWin(ctx, state) {
  if (!state.won) return;
  ctx.fillStyle = 'rgba(20,12,4,0.55)';
  ctx.fillRect(0, 0, 1280, 720);
  const mins = Math.max(1, Math.round((Date.now() - state.startedAt) / 60000));
  ctx.fillStyle = 'rgba(16,10,5,0.95)';
  ctx.fillRect(340, 220, 600, 240);
  ctx.strokeStyle = '#ffd76a';
  ctx.lineWidth = 3;
  ctx.strokeRect(340, 220, 600, 240);
  ctx.fillStyle = '#ffd76a';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText(WIN_TITLE, 640, 252);
  ctx.fillStyle = '#f2e7c8';
  ctx.font = '18px Georgia, serif';
  wrapText(ctx, WIN_SUB, 380, 320, 520, 26);
  ctx.fillStyle = '#c9a86a';
  ctx.font = 'italic 15px Georgia, serif';
  ctx.fillText(`Solved in ${state.moves} moves · about ${mins} minute${mins === 1 ? '' : 's'}`, 640, 410);
  ctx.fillStyle = '#8fd0a0';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('Click anywhere to play again', 640, 436);
}

export function render(ctx, state) {
  const t = state.t;
  ctx.clearRect(0, 0, 1280, 720);
  drawRoom(ctx, t);
  drawWindow(ctx, t);
  drawClock(ctx, state, t);
  drawOwl(ctx, state, t);
  drawWorkbench(ctx, state, t);
  drawChest(ctx, state, t);
  drawPip(ctx, t);
  drawHotspotHints(ctx, state);
  drawInventory(ctx, state);
  drawDialogue(ctx, state);
  drawToast(ctx, state);
  drawWin(ctx, state);
}

export { slotRect };
