// The Clockwork Attic — game state: what has happened, what the player carries.
// One clear job: a plain state object, a fresh start, and the win reset.

import { ITEMS } from './config.js';

export function freshState() {
  return {
    // story flags
    gearFound: false,
    clockFixed: false,
    clockWound: false,
    chestOpen: false,
    won: false,
    metOwl: false,
    // inventory holds item ids, in strip order
    inventory: [ITEMS.key.id, ITEMS.watch.id],
    selected: null, // id of the inventory item armed for use, or null
    // dialogue: array of [speaker, text]; empty when no dialogue is showing
    dialogue: [],
    dialogueIndex: 0,
    // hover + feedback
    hoverHotspot: null,
    hoverSlot: -1,
    toast: '',
    toastUntil: 0,
    // counters shown on the win screen
    moves: 0,
    startedAt: Date.now(),
    // animation clock (seconds since boot)
    t: 0,
  };
}

// Current dialogue line, or null.
export function currentLine(state) {
  if (!state.dialogue.length) return null;
  return state.dialogue[state.dialogueIndex] ?? null;
}

// Show a list of [speaker, text] lines, starting at the first.
export function say(state, lines) {
  state.dialogue = lines.slice();
  state.dialogueIndex = 0;
}

// Advance the dialogue; returns true while more lines remain.
export function advanceDialogue(state) {
  if (!state.dialogue.length) return false;
  state.dialogueIndex += 1;
  if (state.dialogueIndex >= state.dialogue.length) {
    state.dialogue = [];
    state.dialogueIndex = 0;
    return false;
  }
  return true;
}

export function addItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}
