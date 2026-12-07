// The Clockwork Attic — screenshot presets: fixed game states for the four shots.
// One clear job: map ?shot=<name> to a ready-to-photograph state.

import { ITEMS, LINES } from './config.js';
import { addItem, say } from './state.js';

// start: fresh attic, opening dialogue, nothing solved yet.
export function presetStart(state) {
  say(state, LINES.intro);
  state.hoverHotspot = 'clock';
}

// play: mid-game — cogwheel found, gear armed, owl hinting, clock waiting.
export function presetPlay(state) {
  state.gearFound = true;
  addItem(state, ITEMS.gear.id);
  state.selected = ITEMS.gear.id;
  state.hoverHotspot = 'clock';
  state.moves = 4;
  say(state, LINES.owlAfterGear);
}

// owl: a close moment with Brassbeak, first meeting dialogue.
export function presetOwl(state) {
  state.metOwl = true;
  state.hoverHotspot = 'owl';
  state.moves = 2;
  say(state, LINES.owlFirst);
}

// end: the chest open, the music box playing, the win banner up.
export function presetEnd(state) {
  state.gearFound = true;
  addItem(state, ITEMS.gear.id);
  state.clockFixed = true;
  state.clockWound = true;
  state.chestOpen = true;
  state.won = true;
  state.moves = 9;
  state.dialogue = [];
}

export const PRESETS = {
  start: presetStart,
  play: presetPlay,
  owl: presetOwl,
  end: presetEnd,
};

export function applyShot(state, name) {
  const preset = PRESETS[name];
  if (preset) preset(state);
  return state;
}
