// Everything about the floor and the pack that is worth tweaking lives here.
export const T = 24; // one tile, in game pixels

export const DOGS = [
  { id: 'virgil', name: 'Virgil', cls: 'Wizard', color: '#7a5cd6', move: 'Sparkle spell', for: 'magic', chat: 'I know a spell or two.' },
  { id: 'zero', name: 'Zero', cls: 'Paladin', color: '#4c9bd9', move: 'Shield and heal', for: 'light', chat: 'I will keep us safe!' },
  { id: 'sally', name: 'Sally', cls: 'Barbarian', color: '#d9573f', move: 'Zoomies!', for: 'smash', chat: 'SMASH? Can I smash?' },
  { id: 'jack', name: 'Jack', cls: 'Rogue', color: '#3f9a5c', move: 'Sneaky swipe', for: 'lock', chat: 'You did not see me.' },
  { id: 'disa', name: 'Disa', cls: 'Bard', color: '#d6559f', move: 'Happy song', for: 'song', chat: 'Aroo! Sing with me!' },
];

// Rooms are [left, top, right, bottom] in tiles; everything else is rock.
export const SIZE = [47, 23];
export const ROOMS = [[1, 2, 9, 8], [12, 2, 20, 8], [23, 2, 32, 8], [35, 2, 45, 8], [34, 13, 45, 20], [12, 13, 31, 20]];
// Passages between them, shut until their step is done.
export const DOORS = [
  { id: 'lantern', box: [10, 5, 11, 6] }, { id: 'wall', box: [21, 5, 22, 6] }, { id: 'cat', box: [33, 5, 34, 6] },
  { id: 'lock', box: [39, 9, 40, 12] }, { id: 'song', box: [32, 16, 33, 17] },
];
export const START = [6, 6];
export const GEMS = [[7, 7], [8, 3], [13, 7], [17, 3], [19, 7], [25, 7], [31, 3], [37, 3], [44, 7], [43, 3], [36, 7], [36, 14], [29, 19], [17, 19]];

// The floor, in order. `at` is the thing, `stand` is where the dog goes to use it.
export const STEPS = [
  { id: 'lantern', need: 'magic', at: [6, 3], stand: [6, 4], goal: 'Light the lantern', see: 'The lantern is out. We need magic!', ask: 'Who is our wizard?', win: ['virgil', 'Sparkle, sparkle, GLOW!'], after: [['virgil', 'How odd. A lantern does not put itself out.'], ['jack', 'I smell a mystery!']] },
  { id: 'note1', note: 'first', at: [16, 5], goal: 'Look at the paper on the floor', after: [['sally', 'S? That is me! But I did NOT do it.'], ['penny', 'I know, Sally. It must be another S.'], ['virgil', 'Hmm. That writing...']] },
  { id: 'wall', need: 'smash', at: [21, 5.5], stand: [19, 5], goal: 'Get past the cracked wall', see: 'This wall has a crack. We need someone strong!', ask: 'Who is our barbarian?', win: ['sally', 'SALLY SMASH! That was fun!'] },
  { id: 'cat', fight: 'cat', at: [29, 5], goal: 'Someone is in the way', clue: 'cat', after: [['penny', 'Small, gray and quiet. I will put that in the clue book.']] },
  { id: 'dark', need: 'light', at: [35, 5.5], stand: [34, 5], goal: 'The next room is too dark', see: 'I can not see in there. We need light!', ask: 'Who is our paladin?', win: ['zero', 'My glow will guide us.'] },
  { id: 'lock', need: 'lock', at: [39.5, 10], stand: [39, 8], puzzle: 'levers', goal: 'Open the locked gate', see: 'The gate is locked. We need someone sneaky!', ask: 'Who is our rogue?', win: ['jack', 'Click! Too easy.'] },
  { id: 'song', need: 'song', at: [32, 16.5], stand: [34, 16], puzzle: 'door', goal: 'Wake the singing door', see: 'This door likes music. We need a song!', ask: 'Who is our bard?', win: ['disa', 'Aroo-roo-ROOO!'] },
  { id: 'bear', fight: 'bear', at: [21, 16], stand: [24, 16], goal: 'Something BIG is in the hall', clue: 'bear', after: [['zero', 'A thief who says sorry? That is strange.']] },
  { id: 'big', need: 'magic', at: [15, 15], stand: [15, 16], goal: 'Light the great lantern', see: 'The great lantern! We need magic!', ask: 'Who is our wizard?', win: ['virgil', 'Glow bright, old friend!'], after: [['virgil', 'My spell will help for now. But the real light is still missing.'], ['disa', 'Look! Something was hiding under the lantern!']] },
  { id: 'note2', note: 'last', at: [13, 17], goal: 'Read the paper by the great lantern', after: [] },
];

// `need` says which dog helps the most. `mood` is how many hearts cheer it up.
export const CRITTERS = {
  cat: { name: 'Doodle Cat', size: 32, feet: 30, scale: 1, mood: 6, need: 'jack', hello: 'Hiss! My paw hurts!', hint: 'There is a thorn in its paw. Someone sneaky could pull it out.', solved: 'Jack pulled out the thorn! The cat feels much better.', grump: 'The cat hisses!', bye: 'Purr. Can I come too?' },
  bear: { name: 'Grumble Bear', size: 36, feet: 33, scale: 2, mood: 9, need: 'disa', hello: 'GRRR! I can not sleep!', hint: 'The bear is so tired. A soft song might help it rest.', solved: 'The song makes the bear sway!', grump: 'The bear stomps!', bye: 'Yawn. Thank you, little pack.' },
};
