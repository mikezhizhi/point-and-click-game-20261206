// The Clockwork Attic — input: clicks, hover, and the puzzle rules.
// One clear job: decide what a click means and change state for it.

import { HOTSPOTS, INVENTORY_BAR, ITEMS, LINES } from './config.js';
import { addItem, advanceDialogue, currentLine, freshState, hasItem, say } from './state.js';
import { chimeSound, clickSound, pickupSound, startTicking, winMelody } from './audio.js';
import { slotRect } from './render.js';

function toast(state, text) {
  state.toast = text;
  state.toastUntil = Date.now() + 2600;
}

function hitHotspot(x, y) {
  for (const hs of HOTSPOTS) {
    if (x >= hs.x && x < hs.x + hs.w && y >= hs.y && y < hs.y + hs.h) return hs.id;
  }
  return null;
}

function hitSlot(state, x, y) {
  for (let i = 0; i < state.inventory.length; i++) {
    const r = slotRect(i);
    if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return i;
  }
  return -1;
}

// --- hotspot actions -------------------------------------------------------

function useClock(state) {
  if (state.clockWound) { say(state, LINES.clockRunning); return; }
  if (!state.clockFixed) {
    say(state, state.gearFound ? LINES.clockNeedsGear : LINES.clockStopped);
    return;
  }
  say(state, LINES.clockFixed);
}

function useOwl(state) {
  state.metOwl = true;
  if (state.won || state.chestOpen) { say(state, LINES.owlAfterWin); return; }
  if (state.clockWound) { say(state, LINES.clockWound); return; }
  if (state.clockFixed) { say(state, LINES.owlAfterFixed); return; }
  if (state.gearFound) { say(state, LINES.owlAfterGear); return; }
  say(state, LINES.owlFirst);
}

function useChest(state) {
  if (state.chestOpen) { say(state, LINES.chestOpen); return; }
  say(state, LINES.chestLocked);
}

function useWorkbench(state) {
  if (!state.gearFound) {
    state.gearFound = true;
    addItem(state, ITEMS.gear.id);
    pickupSound();
    say(state, LINES.workbenchFirst);
    toast(state, 'Got the Cogwheel!');
    return;
  }
  say(state, LINES.workbenchLater);
}

function useWindow(state) {
  say(state, LINES.windowLook);
}

const HOTSPOT_USE = {
  clock: useClock,
  owl: useOwl,
  chest: useChest,
  workbench: useWorkbench,
  window: useWindow,
};

// --- using an inventory item on a hotspot ----------------------------------

function useItemOn(state, itemId, hotspotId) {
  state.moves += 1;
  if (itemId === 'gear' && hotspotId === 'clock') {
    if (state.clockFixed) { say(state, LINES.clockFixed); return; }
    state.clockFixed = true;
    chimeSound();
    say(state, LINES.gearOnClock.concat(LINES.clockFixed));
    return;
  }
  if (itemId === 'key' && hotspotId === 'clock') {
    if (!state.clockFixed) { say(state, LINES.clockNeedsGear); return; }
    if (state.clockWound) { say(state, LINES.clockRunning); return; }
    state.clockWound = true;
    state.selected = null;
    chimeSound();
    startTicking();
    say(state, LINES.keyOnClock.concat(LINES.clockWound));
    toast(state, 'The clock is ticking!');
    return;
  }
  if (itemId === 'key' && hotspotId === 'chest') {
    if (state.chestOpen) { say(state, LINES.chestOpen); return; }
    if (!state.clockWound) { say(state, LINES.chestLockedNoWind); return; }
    state.chestOpen = true;
    state.won = true;
    state.selected = null;
    winMelody();
    say(state, LINES.keyOnChest.concat(LINES.chestOpen));
    return;
  }
  if (itemId === 'watch' && hotspotId === 'clock') { say(state, LINES.watchOnClock); return; }
  if (itemId === 'watch' && hotspotId === 'owl') { say(state, LINES.watchOnOwl); return; }
  say(state, LINES.wrongUse);
}

// --- public handlers -------------------------------------------------------

export function handleClick(state, x, y) {
  // win screen: any click restarts (after the win dialogue is dismissed)
  if (state.won && !currentLine(state)) {
    return freshState();
  }
  // dialogue showing: any click advances it
  if (currentLine(state)) {
    clickSound();
    advanceDialogue(state);
    return state;
  }
  // inventory slot?
  if (y >= INVENTORY_BAR.y) {
    const slot = hitSlot(state, x, y);
    if (slot >= 0) {
      const id = state.inventory[slot];
      state.selected = state.selected === id ? null : id;
      clickSound();
      if (state.selected) toast(state, `${ITEMS[id].name} — now click where to use it`);
    }
    return state;
  }
  // hotspot?
  const hs = hitHotspot(x, y);
  if (hs) {
    state.moves += 1;
    if (state.selected) {
      const item = state.selected;
      state.selected = null;
      clickSound();
      useItemOn(state, item, hs);
    } else {
      clickSound();
      HOTSPOT_USE[hs](state);
    }
    return state;
  }
  // empty floor: deselect
  state.selected = null;
  return state;
}

export function handleHover(state, x, y) {
  state.hoverHotspot = y < INVENTORY_BAR.y ? hitHotspot(x, y) : null;
  state.hoverSlot = y >= INVENTORY_BAR.y ? hitSlot(state, x, y) : -1;
}
