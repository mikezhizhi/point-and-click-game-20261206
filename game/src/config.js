// The Clockwork Attic — configuration: layout, hotspots, dialogue, items.
// One clear job: every tunable number and line of text lives here.

export const VIEW = { w: 1280, h: 720 };

export const INVENTORY_BAR = { x: 0, y: 652, w: 1280, h: 68 };
export const DIALOGUE_BOX = { x: 240, y: 528, w: 800, h: 112 };

export const HOTSPOTS = [
  { id: 'clock',     label: 'Grandfather Clock', x: 150,  y: 108, w: 196, h: 512,
    hint: 'The great clock' },
  { id: 'owl',       label: 'Brassbeak the Owl', x: 516,  y: 118, w: 168, h: 172,
    hint: 'A clockwork owl' },
  { id: 'chest',     label: 'Brass Chest',       x: 668,  y: 516, w: 204, h: 140,
    hint: 'A locked brass chest' },
  { id: 'workbench', label: 'Workbench',         x: 884,  y: 372, w: 320, h: 248,
    hint: 'The workbench' },
  { id: 'window',    label: 'Round Window',      x: 1004, y: 52,  w: 184, h: 184,
    hint: 'The round window' },
];

export const ITEMS = {
  key:   { id: 'key',   name: 'Brass Key',   color: '#e8c25a' },
  watch: { id: 'watch', name: 'Pocket Watch', color: '#c8ccd4' },
  gear:  { id: 'gear',  name: 'Cogwheel',    color: '#b08d3e' },
};

export const LINES = {
  intro: [
    ['Pip', 'The attic clock has stopped again. Grandfather would be furious…'],
    ['Pip', 'If I can wake it before midnight, the chest might finally open.'],
  ],
  clockStopped: [
    ['Pip', 'The great clock is silent. Its heart — the brass cog — is missing.'],
    ['Pip', 'Something small and toothed must be hiding on the workbench.'],
  ],
  clockNeedsGear: [
    ['Pip', 'The clockwork is bare where the cog should sit. I need that cogwheel first.'],
  ],
  clockFixed: [
    ['Pip', 'The cogwheel clicks home! Now the clock needs winding.'],
    ['Brassbeak', 'Hoot! A key turns a clock, little apprentice. You are holding one.'],
  ],
  clockWound: [
    ['Pip', 'Tick… tock… TICK… TOCK! It lives!'],
    ['Brassbeak', 'Music to my brass ears. Hear that? The chest just unlocked itself.'],
  ],
  clockRunning: [
    ['Pip', 'The clock ticks happily. Midnight is safe — for tonight.'],
  ],
  chestLocked: [
    ['Pip', 'Locked tight. The brass key should fit — but the latch feels… asleep.'],
    ['Pip', 'Maybe the chest only wakes when the clock is running.'],
  ],
  chestLockedNoWind: [
    ['Pip', 'The key turns, but the latch holds. The chest is waiting for the clock.'],
  ],
  chestOpen: [
    ['Pip', 'It opens! Grandfather’s music box — still playing after all these years!'],
  ],
  workbenchFirst: [
    ['Pip', 'Aha — a loose cogwheel, tucked under the oil rag!'],
    ['Pip', 'This is the clock’s missing heart. Into the pocket it goes.'],
  ],
  workbenchLater: [
    ['Pip', 'Screwdrivers, oil, spare springs… everything a clockmaker needs.'],
  ],
  owlFirst: [
    ['Brassbeak', 'Hoot! The apprentice returns. The clock sulks, the chest sulks.'],
    ['Brassbeak', 'Fix the clock first. A cog is missing — check the workbench, hoot.'],
  ],
  owlAfterGear: [
    ['Brassbeak', 'You found the cog! Fit it into the clock, then wind it with your key.'],
  ],
  owlAfterFixed: [
    ['Brassbeak', 'Hoot hoot! Wind it, wind it! The chest listens for the ticking.'],
  ],
  owlAfterWin: [
    ['Brassbeak', 'The attic wakes, and so does the music. Well done, little apprentice.'],
  ],
  windowLook: [
    ['Pip', 'Moonlight over the rooftops. Somewhere out there, midnight is coming.'],
  ],
  watchOnClock: [
    ['Pip', 'My pocket watch agrees with the wall clock: nearly midnight. No time to waste!'],
  ],
  watchOnOwl: [
    ['Brassbeak', 'Time flies, hoot. Especially when it is broken.'],
  ],
  wrongUse: [
    ['Pip', 'That doesn’t fit there.'],
  ],
  gearOnClock: [
    ['Pip', 'The cogwheel slides into place with a satisfying click.'],
  ],
  keyOnClock: [
    ['Pip', 'Wind… wind… wind…'],
  ],
  keyOnChest: [
    ['Pip', 'The brass key turns smoothly this time. Click!'],
  ],
};

export const WIN_TITLE = 'The attic wakes!';
export const WIN_SUB = 'The music box plays, the clock ticks, and Pip is a clockmaker tonight.';
