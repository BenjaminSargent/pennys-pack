// Chapter four, The Singing Caves: riddles, rhymes and half of an old song.
const CHAPTER = { title: 'Chapter Four: The Singing Caves', blurb: 'An old song has lost half of its words.<br>Can you find them?' };
const INTRO = [
  { title: 'The stairs that hum', text: ['The lower they climb, the louder it gets. It isn’t one voice. It sounds like a hundred tiny voices, all humming together.', '“It’s the crystals,” whispers Virgil. “They remember every song that anybody has ever sung to them.”'] },
  { title: 'The Singing Caves', text: ['Penny steps off the last stair, and the humming stops.', 'It feels as if the whole cave is holding its breath, waiting to find out who she is.'] },
];
const CLUES = {
  verse: { title: 'The words on the wall', text: ['Two little friends with a lantern to share,', 'Down to the caves we go.', 'You bring the biscuits, and I’ll bring the light,', 'Follow the glow below.'] },
  bat: { title: 'What Little Bat heard', text: ['Every night, a gray critter walks through my cave with a heavy bag. She sings while she walks, so that she won’t feel lonely.', 'But she always stops in the middle of the song. I asked her why.', '“The other half belongs to somebody else,” she told me. “He promised to come back and sing it with me.”'] },
  sheet: { title: 'Half of a song sheet', text: ['The paper is yellow and very old. Two different paws have written on it. One is neat. The other is full of smudges.', 'At the bottom it says: “A song for two, by V. and S. We must ALWAYS sing it together.”', 'The bottom half has been torn away.'] },
  second: { title: 'The rest of the song', text: ['If you are lost, and the night is long,', 'Listen, and you will hear', 'Somebody singing the rest of our song.', 'That’s how you’ll know I’m near.'] },
};
const PUZZLES = {
  rhyme: { title: 'The crystal door', text: ['The crystals start to sing, but one word is missing:', '“When it is dark, and you can not see,', 'Hold out your paw and stay close to...”', 'Which word rhymes, and makes sense?'], options: [
    { say: 'me', ok: true, why: 'Ting! See and me. The crystals light up, one after another!' },
    { say: 'tree', why: 'It rhymes, but there are no trees in a cave! Which word makes sense, too?' },
    { say: 'Penny', why: 'That is kind, but it doesn’t rhyme with see. Say it out loud!' }] },
  riddle: { title: 'The riddle gate', text: ['Jack turns the lock, but the gate won’t move. It wants to play a game:', '“I have no mouth, but I always reply. I live in the cave, but I never walk by. Shout me a word, and I’ll shout the same. Whisper, and I’ll whisper back your name. What am I?”'], options: [
    { say: 'An echo', ok: true, why: '“Echo... echo... echo...” laughs the gate, and it swings open.' },
    { say: 'A mirror', why: 'A mirror copies what you do, but it can’t shout. Read the riddle again!' },
    { say: 'A parrot', why: 'A parrot does have a mouth! Read the first line again.' }] },
  finish: { title: 'The last line', text: ['Now the crystals want to hear one more verse. Virgil closes his eyes and sings, but his voice shakes, and he can’t finish it.', '“Though we may wander, though we may part, I’ll carry your song...”', 'How does it end?'], options: [
    { say: 'in my heart', ok: true, why: 'Part and heart. The whole cave glows, and somewhere far below, someone stops to listen.' },
    { say: 'in a cart', why: 'It rhymes! But is that how you would finish a song for your best friend?' },
    { say: 'in my pocket', why: 'Dogs don’t have pockets, and it doesn’t rhyme with part. Try again!' }] },
};
const END = [
  ['disa', 'V. and S. The V is for Virgil, isn’t it?'],
  ['virgil', 'Yes. I was only a pup when we wrote that song.'],
  ['jack', 'You KNEW who the thief was! The whole time!'],
  ['virgil', 'I wasn’t sure. And I was ashamed, because I made her a promise, and I didn’t keep it.'],
  ['penny', 'What promise, Virgil?'],
  ['virgil', 'It’s written in my old diary. It is still down here, in our secret den.'],
];
export const FOUR = {
  CHAPTER, INTRO, CLUES, PUZZLES, key: 'pack-chapter4', allDone: 'What did Virgil promise?', friends: 2, outro: 'What did Virgil promise? The trail goes deeper...',
  size: [47, 23], start: [6, 15],
  rooms: [[1, 12, 10, 19], [13, 10, 31, 20], [22, 8, 23, 9], [13, 2, 31, 7], [34, 2, 45, 9], [34, 12, 45, 20]],
  doors: [{ id: 'echo', kind: 'song', box: [11, 15, 12, 16] }, { id: 'riddle', kind: 'bars', box: [32, 4, 33, 5] }, { id: 'boulder', kind: 'rocks', box: [39, 10, 40, 11] }],
  gems: [[2, 13], [9, 13], [14, 19], [18, 11], [30, 12], [24, 19], [30, 19], [15, 3], [18, 6], [28, 6], [35, 3], [44, 9], [35, 19], [44, 13]],
  look: { grout: '#3f4a78', floor: ['#7682ad', '#6f7ba6', '#7f8bb6', '#68749e'], wall: ['#3f4d86', '#3a477e', '#46558f', '#344073'], moss: 2, trim: ['#28305c', '#7f95dc'], rock: ['#1f2750', '#27305c'] },
  dim: '#565c98', bright: '#b9bde2', brightBy: 'echo', dark: { id: 'dark', box: [13, 2, 31, 7] }, lamps: [], friendly: ['cat'], npcs: [],
  decor: [[2, 18, 1, 'pink'], [9, 18, 1, 'blue'], [4, 13, 2, 'blue'], [14, 12, 2, 'pink'], [19, 19, 1, 'blue'], [29, 18, 2, 'blue'], [28, 11, 1, 'pink'], [14, 6, 1, 'gold'], [20, 3, 2, 'blue'], [26, 3, 1, 'pink'], [30, 3, 1, 'gold'], [36, 8, 1, 'pink'], [45, 3, 1, 'blue'], [35, 14, 2, 'gold'], [36, 19, 1, 'blue'], [45, 14, 1, 'pink']].map(([x, y, k, color]) => ({ kind: 'crystal', at: [x, y], k, color })).concat({ kind: 'stairs', at: [43, 18] }),
  steps: [
    { id: 'verse', note: 'verse', at: [8, 17], goal: 'Read the words on the ground', after: [['disa', 'It’s a song! I can hear the tune in my head.'], ['virgil', 'Biscuits. Yes. She always forgot the biscuits.'], ['penny', 'What did you say, Virgil?'], ['virgil', 'Nothing! Nothing at all.']] },
    { id: 'echo', need: 'song', at: [12, 15.5], stand: [10, 15], puzzle: 'rhyme', goal: 'Wake up the crystals', see: 'The crystals have gone quiet. I think they want us to start.', ask: 'Who should sing to them?', win: ['disa', 'They sang it back to me! Did you hear that?'], after: [['zero', 'It’s beautiful. I almost forgot to be on guard.']] },
    { id: 'bat', fight: 'bat', at: [26, 15], stand: [23, 15], clue: 'bat', goal: 'Find out who is squeaking', after: [['jack', 'So there IS a bat with red wings!'], ['sally', 'Yes, but Toad said that it was GIANT.']] },
    { id: 'dark', need: 'light', at: [22.5, 7], stand: [22, 9], goal: 'Follow the humming into the dark cave', see: 'The humming is coming from in there, and I can’t see a thing.', ask: 'Who can light the way?', win: ['zero', 'I’ll go first. That’s what paladins do.'] },
    { id: 'riddle', need: 'lock', at: [32, 4.5], stand: [31, 5], puzzle: 'riddle', goal: 'Get through the riddle gate', see: 'It’s a gate with a tiny, tricky lock.', ask: 'Who has the quickest paws?', win: ['jack', 'I loosened the lock. You did the hard part.'] },
    { id: 'crab', fight: 'crab', at: [43, 5], stand: [40, 5], clue: 'sheet', goal: 'Something is snapping its claws', after: [['penny', 'V. and S. Who is V?'], ['virgil', 'Oh, look at that boulder. We should do something about that boulder.']] },
    { id: 'boulder', need: 'smash', at: [39.5, 10], stand: [39, 9], goal: 'Clear the fallen rocks', see: 'These rocks have fallen right across our path. And there are no library rules down here!', ask: 'Who has been waiting for this ALL day?', win: ['sally', 'FINALLY! SALLY SMASH!'] },
    { id: 'second', note: 'second', at: [39, 16], goal: 'Find the rest of the song', after: [['disa', 'It’s the missing half! It was here all along.']], puzzles: ['finish'], end: END },
  ],
  critters: {
    bat: { name: 'Little Bat', flat: true, size: 30, scale: 1, mood: 8, need: 'sally', side: -1, home: [28, 13], hello: 'I didn’t take it! I didn’t take ANYTHING!', hint: 'Everyone thinks the bat stole the light, and now his wing is stuck under a rock. Someone strong could lift it.', solved: 'Sally lifted the rock with one paw! The bat can stretch his wings again.', grump: 'The bat lets out a very LOUD squeak!', bye: 'You believe me? Nobody ever believes a bat!', then: 'The humming is louder up here. Let’s follow it.' },
    crab: { name: 'Crystal Crab', flat: true, size: 32, scale: 1, mood: 9, need: 'virgil', side: -1, home: [44, 6], hello: 'Snip, snap! Nobody may look at me!', hint: 'Crab’s shell used to sparkle, but it has gone dull, and he feels embarrassed. A little magic might bring back the shine.', solved: 'Virgil’s spell made the shell sparkle like a hundred stars!', grump: 'Crab snaps his claws at everybody!', bye: 'Ooh. Look at me! No, really. Look at me!', then: 'The song goes on, behind those rocks.' },
  },
};
