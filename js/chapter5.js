// Chapter five, Virgil's Secret: pages of an old diary, found in the wrong order.
const CHAPTER = { title: 'Chapter Five: Virgil’s Secret', blurb: 'The old wizard has been hiding something.<br>It is all in his diary.' };
const INTRO = [
  { title: 'The long tunnel', text: ['Nobody speaks for a while. Virgil walks in front, slower than usual, with his hat pulled down over his eyebrows.', '“I haven’t been here since I was a pup,” he says at last. “I was afraid that it would make me sad.”'] },
  { title: 'The secret den', text: ['It’s a cozy little den, covered in dust. There are two small cushions, two small cups, and a sign that says NO GROWN-UPS.', 'Old pages are scattered everywhere. The wind must have blown Virgil’s diary to pieces.'] },
];
const CLUES = {
  autumn: { title: 'Diary page: Autumn', text: ['Our den is finished! It took us the whole autumn, because Smudge kept stopping to admire the leaves.', 'Nobody can get in without the password. Smudge picked it. It’s the word STAR, but spelled backwards, so that nobody will ever guess.', 'I think she’s the cleverest friend in the world.'] },
  spring: { title: 'Diary page: Spring', text: ['Today I met somebody at the library. She’s small and gray, and she had ink all over her paws.', 'She signed her card, and then she sneezed and smudged it. We laughed so hard that Owl sent us outside!', 'I asked what her name was. “Well,” she said, looking at the card, “I suppose it’s Smudge.”'] },
  winter: { title: 'Diary page: Winter', text: ['My family is moving to a house on top of the hill. We’re leaving tomorrow morning.', 'Smudge didn’t cry, but her whiskers were shaking. I gave her my half of our song from last summer.', 'I promised that I’d come back before the first snow. A wizard never breaks a promise.'] },
  letter: { title: 'The letter that was never delivered', text: ['Dear Smudge,', 'I can’t come before the snow. I fell off the porch and broke my leg, and the doctor says I must stay in bed until spring.', 'Please don’t think that I’ve forgotten you. I think about you every single day. Will you wait for me?', 'Your best friend, Virgil'] },
  gate: { title: 'Smudge’s note on the gate', text: ['I waited by this gate every evening, until the snow covered my paws. You never came, and you never wrote.', 'I told myself that you had forgotten me, because that was easier than wondering.', 'I’m not angry anymore. But I don’t think I’ll wait for anyone again.'] },
};
const PUZZLES = {
  password: { title: 'The secret password', text: ['The little door has eyes, and they are looking at Penny.', '“Password?” it says. “You only have to say it once, but you have to say it right.”'], book: true, options: [
    { say: 'STAR', why: '“Close!” says the door. “But that’s the right way round.” Read the diary page again!' },
    { say: 'RATS', ok: true, why: '“Rats it is!” says the door. “I haven’t heard that in years.”' },
    { say: 'TARS', why: '“You’ve mixed up the letters,” says the door. Start at the END of the word, and go backwards!' }] },
  seasons: { title: 'The music box', order: true, book: true, text: ['On the lid are four small pictures, and they’re all in the wrong places. The diary pages can tell you what really happened.', 'Tap the pictures in order, from the first thing that happened to the last.'],
    options: [{ say: 'Two pups meet at the library' }, { say: 'They write a song for two' }, { say: 'They finish building their den' }, { say: 'They say goodbye' }], hint: 'The music box goes PLINK. That isn’t what happened next. Look for the season on each page!', done: 'Click, click, click, click! The music box begins to play.' },
  sorry: { title: 'What went wrong?', text: ['Penny lays the letter beside the note. They were written in the very same week.', 'Why did Smudge believe that Virgil had forgotten her?'], book: true, options: [
    { say: 'His letter got lost, so she never read it.', ok: true, why: 'Yes. He did write to her. She did wait for him. And neither of them ever knew.' },
    { say: 'He was too busy having fun in his new house.', why: 'Hmm. Where was Virgil all winter? Read his letter again.' },
    { say: 'He was angry about the smudged card.', why: 'Hmm. What did they do when the card got smudged? Read the spring page again.' }] },
};
const END = [
  ['virgil', 'All these years, she thought that I broke my promise.'],
  ['sally', 'You didn’t break it. You broke your LEG.'],
  ['zero', 'It isn’t too late. You can still keep it.'],
  ['virgil', 'What if she doesn’t want to see me?'],
  ['penny', 'Then you can say sorry anyway. We’ll be right beside you.'],
  ['jack', 'Shh! Do you hear that? It’s coming from under the floor.'],
  ['disa', 'Tap. Tap. Tap.'],
  ['penny', 'The egg! It’s almost time!'],
];
export const FIVE = {
  CHAPTER, INTRO, CLUES, PUZZLES, key: 'pack-chapter5', allDone: 'Find Smudge!', friends: 2, outro: 'The egg is tapping. Smudge is waiting at the very bottom...',
  size: [47, 24], start: [6, 8],
  rooms: [[1, 3, 9, 10], [12, 3, 30, 12], [33, 3, 45, 11], [23, 17, 23, 18], [24, 15, 45, 21], [2, 15, 20, 21]],
  doors: [{ id: 'password', kind: 'wood', box: [10, 6, 11, 7] }, { id: 'moth', kind: 'curtain', box: [31, 6, 32, 7] }, { id: 'trunk', kind: 'lock', box: [38, 12, 39, 14] }, { id: 'music', kind: 'song', box: [21, 17, 22, 18] }],
  gems: [[2, 9], [3, 4], [13, 11], [18, 5], [24, 11], [29, 4], [34, 10], [44, 10], [34, 4], [44, 20], [30, 21], [25, 16], [18, 20], [12, 16]],
  look: { grout: '#5c4a3c', floor: ['#8f7860', '#88725b', '#967f66', '#806b55'], wall: ['#6b4f3f', '#644a3b', '#725545', '#5b4335'], moss: .95, trim: ['#452f24', '#b98a5c'], rock: ['#30231d', '#3a2b23'], rug: [18, 6, 5, 4], snow: [2, 15, 20, 21] },
  dim: '#77658a', bright: '#cbb9a8', brightBy: 'password', dark: null, lamps: [], friendly: ['cat'], npcs: [],
  decor: [{ kind: 'candle', at: [4, 6] }, { kind: 'shelf', at: [6, 4], v: 0 }, { kind: 'shelf', at: [14, 4], v: 1 }, { kind: 'books', at: [13, 8] }, { kind: 'cushions', at: [20, 5] }, { kind: 'candle', at: [23, 4] }, { kind: 'shelf', at: [27, 4], v: 2 }, { kind: 'books', at: [29, 11] },
    { kind: 'trunk', at: [42, 5] }, { kind: 'candle', at: [44, 4] }, { kind: 'shelf', at: [37, 4], v: 1 }, { kind: 'books', at: [34, 8] }, { kind: 'candle', at: [44, 16] }, { kind: 'mailbox', at: [28, 16] }, { kind: 'books', at: [40, 21] },
    { kind: 'candle', at: [19, 16] }, { kind: 'snowman', at: [15, 16] }, { kind: 'snowman', at: [6, 21] }, { kind: 'stairs', at: [4, 18] }],
  steps: [
    { id: 'autumn', note: 'autumn', at: [8, 4], goal: 'Pick up the first diary page', after: [['disa', 'Smudge! Her name is SMUDGE!'], ['jack', 'Smudged ink. A smudged card. Of course!'], ['virgil', 'I should have told you. I’m sorry, Penny.']] },
    { id: 'password', need: 'magic', at: [11, 6.5], stand: [9, 7], puzzle: 'password', goal: 'Open the little door', see: 'It’s a magic door. It must have been made by a very young wizard.', ask: 'Who made this door when he was a pup?', win: ['virgil', 'I was only six months old. I was very proud of it.'] },
    { id: 'moth', fight: 'moth', at: [26, 8], stand: [23, 8], clue: 'spring', goal: 'Someone is guarding a page', after: [['penny', 'So that is how you met. You laughed until you got sent outside.'], ['virgil', 'It was the best day of my life.']] },
    { id: 'trunk', need: 'lock', at: [42, 5], stand: [41, 6], clue: 'winter', goal: 'Look inside the old trunk', see: 'The trunk has three locks on it. Somebody really wanted to keep this safe.', ask: 'Who could open all three?', win: ['jack', 'Click, click, click! And there’s a key in here, too.'], after: [['zero', 'You promised to come back before the snow.'], ['virgil', 'And I didn’t.'], ['penny', 'There has to be a reason. Let’s keep looking.']] },
    { id: 'mole', fight: 'mole', at: [33, 18], stand: [36, 18], clue: 'letter', goal: 'Help whoever is under the dirt', after: [['penny', 'Virgil, you DID write to her!'], ['virgil', 'And she never got it. Oh, Smudge.']] },
    { id: 'music', need: 'song', at: [22, 17.5], stand: [24, 18], puzzle: 'seasons', goal: 'Open the music box door', see: 'There’s a music box built into this door. It’s waiting for somebody to start the tune.', ask: 'Who could sing the first note?', win: ['disa', 'Listen, Virgil. It’s playing your song.'] },
    { id: 'gate', note: 'gate', at: [9, 18], goal: 'Read the note by the garden gate', after: [], puzzles: ['sorry'], end: END },
  ],
  critters: {
    moth: { name: 'Dusty Moth', flat: true, size: 32, scale: 1, mood: 8, need: 'zero', side: -1, home: [28, 10], hello: 'Stay away from my page! It’s all I have!', hint: 'Moth has lived in the dark for so long that she has forgotten what light looks like. Someone who glows could remind her.', solved: 'Zero glowed as softly as the moon, and Moth danced around him!', grump: 'Moth flaps her wings and fills the air with dust!', bye: 'Thank you. I only kept the page because it was so happy.', then: 'Moth pulled the curtain back for us.' },
    mole: { name: 'Mail Mole', flat: true, size: 32, scale: 1, mood: 9, need: 'sally', side: 1, home: [31, 16], hello: 'Mmmph! Mmmph mmph MMMPH!', hint: 'Mole’s tunnel fell in on top of him, and he can’t dig himself out. Someone strong could help him dig.', solved: 'Sally dug so fast that the dirt went everywhere. Mole is free!', grump: 'Mole kicks up a big cloud of dirt!', bye: 'Pardon me! I’ve been carrying this letter for years and years.', then: 'The garden gate is just past that door.' },
  },
};
