// The Mushroom Market: the map and the steps of chapter two. The longer texts are in story2.js.
import * as story from './story2.js';
export const TWO = {
  ...story, key: 'pack-chapter2', allDone: 'What does S need?', friends: 3,
  size: [47, 24], start: [6, 12],
  rooms: [[1, 9, 9, 14], [12, 3, 30, 20], [33, 3, 41, 9], [33, 13, 45, 19]],
  doors: [{ id: 'glow', kind: 'vines', box: [10, 11, 11, 12] }, { id: 'shop', kind: 'wood', box: [31, 6, 32, 7] }, { id: 'toad', kind: 'curtain', box: [31, 16, 32, 17] }],
  gems: [[2, 10], [8, 13], [13, 13], [18, 3], [24, 3], [30, 4], [19, 8], [16, 19], [24, 20], [30, 12], [35, 8], [40, 4], [35, 18], [44, 14]],
  look: { grout: '#66797a', floor: ['#93a596', '#8a9d90', '#9baa9a', '#83968b'], wall: ['#4f6a72', '#496269', '#557178', '#425a62'], moss: .72, trim: ['#33505a', '#6f98a0'], rock: ['#26404a', '#2d4a54'] },
  dim: '#566394', bright: '#b3b4d0', brightBy: 'glow', dark: null, lamps: [{ id: 'market', at: [15, 10], k: 2 }], friendly: ['cat'],
  decor: [
    { kind: 'shroom', at: [6, 9], k: 2, color: 'pink' }, { kind: 'shroom', at: [2, 13], k: 1, color: 'blue' },
    { kind: 'shroom', at: [12, 7], k: 2, color: 'blue' }, { kind: 'shroom', at: [13, 17], k: 2, color: 'pink' }, { kind: 'shroom', at: [19, 19], k: 1, color: 'gold' }, { kind: 'shroom', at: [30, 9], k: 1, color: 'pink' }, { kind: 'shroom', at: [12, 20], k: 1, color: 'gold' },
    { kind: 'stall', at: [15, 5], color: ['#e0703f', '#fff1d0'], goods: 'soup' }, { kind: 'stall', at: [21, 5], color: ['#d6559f', '#fff1f8'], goods: 'ribbons' }, { kind: 'stall', at: [28, 5], color: ['#3f9a5c', '#f2ffe0'], goods: 'things' },
    { kind: 'shroom', at: [34, 4], k: 1, color: 'gold' }, { kind: 'stall', at: [38, 5], color: ['#3f9a5c', '#f2ffe0'], goods: 'things' },
    { kind: 'shroom', at: [34, 14], k: 2, color: 'gold' }, { kind: 'shroom', at: [45, 19], k: 1, color: 'blue' }, { kind: 'stairs', at: [43, 16] },
  ],
  npcs: [{ id: 'snail', at: [17.5, 6], sleeps: 'snail' }, { id: 'unicorn', at: [23, 11], dir: 7, until: 'snail', grumpy: true }, { id: 'toad', at: [25.6, 6], until: 'fib' }],
  steps: [
    { id: 'glow', need: 'magic', at: [6, 10], stand: [6, 11], goal: 'Wake up the giant mushrooms', see: 'These giant mushrooms should be glowing. Something has put them out!', ask: 'Who could wake them with a spell?', win: ['virgil', 'Shimmer, glimmer, mushrooms... GLOW!'], after: [['disa', 'Ooh! They look like little moons.'], ['jack', 'It is very quiet. Where is everybody?']] },
    { id: 'notice', note: 'notice', board: true, at: [17, 12], goal: 'Read the notice board', after: [['penny', 'Three critters were here last night. One of them must have seen something.'], ['zero', 'Then we should ask them, one at a time.']] },
    { id: 'snail', need: 'song', at: [17.5, 6], stand: [18, 7], clue: 'snail', goal: 'Wake up Snail', see: 'Snail is fast asleep in his shell. How can we wake him gently?', ask: 'Who could wake him with music?', win: ['disa', 'Good morning, Mister Snail! Aroo!'], after: [['jack', 'A big, soft bag? I wonder what was in it.']] },
    { id: 'unicorn', fight: 'unicorn', at: [23, 11], stand: [20, 11], clue: 'unicorn', goal: 'Find out why Unicorn is upset', after: [['sally', 'I like her. Can we keep her?']] },
    { id: 'fib', note: 'toad', talk: true, at: [25.6, 6], stand: [25, 7], goal: 'Ask Toad what he saw', before: [['Toad', 'We are shut! What do you want?'], ['penny', 'Did you see who took the market light?']], after: [['penny', 'Hmm. These three stories do not match.']], puzzles: ['who', 'how'], end: [['Toad', 'Well... you can not prove it! Good night!'], ['jack', 'Proof? Leave that to me.']] },
    { id: 'shop', need: 'lock', at: [31, 6.5], stand: [30, 7], puzzle: 'drawers', clue: 'receipt', goal: 'Find proof in Toad’s shop', see: 'Toad locked his shop and hurried away. There must be proof inside.', ask: 'Who can sneak in without a sound?', win: ['jack', 'Got it! Nobody heard a thing.'], after: [['penny', 'Toad was not being mean. He was trying to keep a promise.'], ['sally', 'I can smell him! He is down by the red curtain.']] },
    { id: 'toad', fight: 'toad', at: [29, 16], stand: [27, 16], clue: 'truth', goal: 'Talk to Toad by the red curtain', after: [['zero', 'It is hard to keep a promise AND tell the truth.'], ['penny', 'You told the truth in the end, Toad. That was brave.']] },
    { id: 'card', note: 'card', at: [39, 16], goal: 'Look at the card behind the curtain', after: [], puzzles: ['why'], end: story.ENDING },
  ],
  critters: {
    unicorn: { name: 'Unicorn', size: 40, feet: 36, scale: 1, mood: 7, need: 'sally', dir: 7, side: -1, home: [23.6, 6], hello: 'STOP! Do not step on my ribbons!', hint: 'Her best ribbons are trapped under a heavy crate. Someone strong could move it.', solved: 'Sally tossed the crate away! All of the ribbons are free.', grump: 'Unicorn stamps her hooves!', bye: 'Thank you! I am sorry I was so cross.', then: 'Two stories so far. Now we should ask Toad.' },
    toad: { name: 'Toad', size: 30, feet: 26, scale: 1, mood: 9, need: 'zero', dir: 7, side: -1, flat: true, home: [29, 13], hello: 'Go away! I am in so much trouble!', hint: 'Toad thinks everyone is angry with him. Someone noble could promise to protect him.', solved: 'Zero promised to keep Toad safe. He stopped shaking!', grump: 'Toad puffs up and CROAKS!', bye: 'You are not angry with me? Oh, thank goodness.', then: 'Toad opened the curtain. He kept her library card back there!' },
  },
};
