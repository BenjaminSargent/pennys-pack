// Book Two, chapter five, Jack's Secret: a story inside the story. Putting events in order, and how somebody felt.
const CHAPTER = { title: 'Chapter Five: Jack’s Secret', blurb: 'The pack walks into a story that nobody finished.<br>Be careful not to fall off the edge.' };
const INTRO = [
  { title: 'Through the page', text: ['Penny puts out her hand and touches the enormous white page. It ripples like milk. She takes a breath, holds on to Jack’s collar, and steps through.', 'On the other side, everything has been drawn in pencil. The ground has pale blue lines on it, like a school notebook.'] },
  { title: 'Page one', text: ['“I was the smallest pup in my family,” says Jack. “I couldn’t run fast, and I couldn’t bark loudly. But I could make things up. So I wrote a story about somebody small who was brave.”'] },
];
const CLUES = {
  page1: { title: 'Jack’s story: page one', text: ['Once upon a time there was a little creature made out of ink. Her name was Inkling, and she was braver than anybody knew.', 'She lived in a house with no door, because I can’t draw doors. Every night she looked at the moon and thought, “There must be something out there for me to find.”', 'So one morning she packed a sandwich, and she set out to find'] },
  dragon: { title: 'What Cardboard Dragon said', text: ['I’m on page two. I’m supposed to be the wicked dragon who guards the bridge. It says, “The dragon opened his terrible jaws, and then”', 'And then NOTHING. I’ve had my jaws open for six years.', 'I’m not even sure that I’m wicked. Nobody ever wrote down why.'] },
  margin: { title: 'Notes in the margin', text: ['Somebody has written all over the edges of page two, and pressed so hard that the pencil went through the paper.', '“This is babyish. Nobody would want to read this. I should never have shown it to him.”', 'There are three round, wrinkled spots on the page, where something wet fell on it and dried.'] },
  knight: { title: 'What the Knight remembers', text: ['I was drawn on a Saturday. The pup was so excited that he drew me with two left feet.', 'On Sunday he took his story to a bigger dog and read it out loud. The bigger dog yawned. Then he laughed, but not at the funny parts.', 'On Monday the pup came back. He looked at me for a long time, and then he shut the book. I never did find out what my first words were.'] },
  letter: { title: 'The last line on the last page', text: ['Under Jack’s unfinished sentence, somebody has been trying to finish it. The writing is small, neat and inky.', '“...she set out to find a TREASURE.” That has been crossed out. “...a CASTLE.” Crossed out. “...a CROWN.” Crossed out, twice.', 'And at the very bottom: “None of these are right. I think that only he knows. But he isn’t coming, so I will have to use every word in the world, until one of them fits.”'] },
};
const PUZZLES = {
  feel: { title: 'How did Jack feel?', book: true, text: ['Penny reads the notes in the margin twice. Jack won’t look at her.', 'Think about how hard the pencil was pressed, and about the three round spots. How did Jack feel when he wrote this?'], options: [
    { say: 'Bored, because the story was dull', why: 'Somebody who is bored doesn’t press so hard that the pencil goes through the paper. And what made those three spots?' },
    { say: 'Ashamed and hurt, because somebody had been unkind about it', ok: true, why: 'Yes. The three spots are tears. “I should never have shown it to HIM,” he wrote. Somebody made him feel that way.' },
    { say: 'Proud, because it was finished', why: 'It wasn’t finished! And would a proud writer say, “Nobody would want to read this”?' }] },
  line: { title: 'The Knight’s first words', choice: true, text: ['The Knight kneels down in front of Penny, with a noise like falling saucepans. “I’ve waited six years for something to say. Would you give me my first line? I would like it to be a good one.”', 'What should a hero’s best friend say?'], options: [
    { say: '“You don’t have to be big to be brave.”', set: { line: '“You don’t have to be big to be brave,”' }, why: 'He says it once, softly. Then he says it again, louder, until it echoes off the pencil hills.' },
    { say: '“Wherever you’re going, I’m coming too.”', set: { line: '“Wherever you’re going, I’m coming too,”' }, why: 'He says it once, softly. Doodle Cat rubs against his tin leg and purrs.' },
    { say: '“I brought sandwiches!”', set: { line: '“I brought sandwiches!”' }, why: 'He says it once, softly. Then he opens his helmet, and there really ARE sandwiches in there.' }] },
  order: { title: 'What really happened?', order: true, book: true, text: ['The singing gate won’t move. “I open for the truth, the whole truth, in the right order,” it hums.', 'Use your clue book. What happened to Jack and his story, from the beginning to the end?'],
    options: [{ say: 'Jack made up a story about Inkling.' }, { say: 'He drew the Knight, and he was excited.' }, { say: 'He read it to a bigger dog, who laughed at it.' }, { say: 'He wrote angry notes and shut the book.' }, { say: 'Inkling waited, and then came to life.' }],
    hint: 'The gate hums a wrong note. That isn’t what happened next! Look for the days of the week in the Knight’s story.', done: 'The gate hums one long, sweet note. “Thank you for telling me,” it says.' },
  why: { title: 'What does Inkling need?', book: true, text: ['Inkling has stolen hundreds of words, and she still can’t finish the sentence. Jack reads her last line out loud, and his voice shakes.', 'What does she need the most?'], options: [
    { say: 'A longer word', why: 'She has seventeen kinds of soup in that bag, and it hasn’t helped! It isn’t about the size of the word.' },
    { say: 'A real treasure', why: 'She tried TREASURE already, and she crossed it out. Read the very last part again.' },
    { say: 'The person who started the story', ok: true, why: 'Yes. “I think that only he knows,” she wrote. She doesn’t need more words. She needs Jack.' }] },
};
const END = [
  ['jack', 'One dog laughed at me. ONE dog. And I believed him instead of believing her.'],
  ['sally', 'Tell me his name. I only want to talk to him. Loudly.'],
  ['virgil', 'I have read four thousand books, Jack, and I wanted to know what happened next more than I have in most of them.'],
  ['penny', 'So do I. Look at the Knight. He’s waiting for page three!'],
  ['jack', 'Then I’d better go and find her. Will you come with me? I’m a bit scared.'],
  ['penny', 'That’s why you’ve got a pack.'],
];
export const T5 = {
  book: 2, CHAPTER, INTRO, CLUES, PUZZLES, key: 'pack-chapter11', allDone: 'On to the last page', friends: 2, outro: 'Can a story be finished after six years?',
  size: [52, 22], start: [4, 6],
  rooms: [[1, 3, 10, 9], [13, 2, 28, 10], [20, 11, 21, 12], [13, 13, 28, 20], [29, 16, 30, 17], [31, 12, 49, 20], [31, 2, 49, 9]],
  doors: [{ id: 'cross', kind: 'scrawl', box: [11, 5, 12, 6] }, { id: 'order', kind: 'seal', box: [39, 10, 40, 11] }],
  gems: [[2, 4], [2, 9], [9, 9], [14, 3], [27, 9], [14, 10], [14, 14], [27, 19], [14, 20], [32, 13], [48, 13], [48, 20], [32, 3], [48, 9]],
  look: { grout: '#b9cfe6', floor: ['#fbf8ee', '#f8f4e8', '#fdfbf3', '#f6f1e3'], wall: ['#8d8a9c', '#9693a6', '#858294'], moss: 2, trim: ['#55526a', '#c9c6d8'], rock: ['#e4dfd0', '#d8d2c0'], lined: true, void: '#d3cdbb' },
  dim: '#bcb8cf', bright: '#f4ecdc', brightBy: 'line', dark: { id: 'dark', box: [13, 13, 28, 20] }, friendly: ['cat', 'ember'], lamps: [], npcs: [],
  decor: [{ kind: 'pencil', at: [4, 4] }, { kind: 'pencil', at: [8, 8] }, { kind: 'house', at: [16, 4] }, { kind: 'pencil', at: [26, 4] }, { kind: 'pencil', at: [16, 9] }, { kind: 'pencil', at: [15, 17] }, { kind: 'scribbles', at: [25, 15] }, { kind: 'scribbles', at: [19, 19] }, { kind: 'castle', at: [35, 14] }, { kind: 'pencil', at: [46, 14] }, { kind: 'pencil', at: [34, 19] }, { kind: 'pencil', at: [34, 4] }, { kind: 'blot', at: [45, 7] }, { kind: 'blot', at: [41, 4] }, { kind: 'scribbles', at: [47, 4] }],
  steps: [
    { id: 'page1', note: 'page1', at: [6, 6], goal: 'Read page one', after: [['disa', 'To find WHAT? You can’t just stop there!'], ['jack', 'I know. I’m sorry. I’ve felt bad about that comma for six years.']] },
    { id: 'cross', need: 'magic', at: [11, 5.5], stand: [10, 5], goal: 'Get past the crossed-out part', see: 'Somebody has scribbled over the path so hard that nobody can walk through it.', ask: 'Who could rub it out without tearing the page?', win: ['virgil', 'A gentle eraser spell. Everyone makes marks they regret.'] },
    { id: 'card', fight: 'card', at: [23, 6], stand: [20, 6], clue: 'dragon', goal: 'Meet the dragon on page two', after: [['penny', 'I think {dragon} has made a friend.']] },
    { id: 'dark', need: 'light', at: [20.5, 13], stand: [20, 11], goal: 'Go down into the shaded part', see: 'This part has been colored in with black crayon, right up to the edges.', ask: 'Who will go first, so that Jack doesn’t have to?', win: ['zero', 'Walk behind me, Jack. You don’t have to look until you’re ready.'] },
    { id: 'margin', note: 'margin', at: [23, 17], goal: 'Read the notes in the margin', after: [['sally', 'Who is “him”?']], puzzles: ['feel'] },
    { id: 'line', fight: 'knight', at: [42, 16], stand: [39, 16], clue: 'knight', goal: 'Talk to the silent Knight', after: [['jack', 'I’m sorry about your feet. And about the six years.']], puzzles: ['line'] },
    { id: 'order', need: 'song', at: [39.5, 11], stand: [39, 12], puzzle: 'order', goal: 'Open the gate to the last page', see: 'This gate is humming very quietly, as if it’s waiting for somebody to join in.', ask: 'Who could hum along with it?', win: ['disa', 'That was the saddest tune I’ve ever sung. But it ended on a high note.'] },
    { id: 'letter', note: 'letter', at: [43, 5], goal: 'Read the last page', after: [], puzzles: ['why'], end: END },
  ],
  critters: {
    card: { name: 'Cardboard Dragon', flat: true, size: 46, scale: 1, mood: 10, need: 'sally', side: -1, home: [25, 8], hello: 'Rrrr... oh, never mind. I open my jaws, and then nothing ever happens. I’m so BORED of being terrible!', hint: 'He has been standing in the same spot for six years, waiting for some action. He doesn’t want to be calmed down. He wants somebody wild to play with, who isn’t afraid of a good tumble.', solved: 'Sally charged, and the dragon charged, and they rolled over and over in a heap. “AGAIN!” roared the dragon.', grump: 'Cardboard Dragon flaps his wings, and one of them bends in the middle!', bye: 'That was the best page of my life! I’m not wicked at all, am I? I’m PLAYFUL.', then: 'The path goes down there. It looks awfully dark.' },
    knight: { name: 'The Knight', flat: true, size: 40, scale: 1, mood: 11, need: 'jack', side: -1, home: [44, 18], hello: '...', hint: 'The Knight opens his mouth, and closes it again. There is an empty speech bubble floating over his helmet. The only one who could tell him who he is would be the pup who drew him.', solved: 'Jack stood on his back legs and whispered something into the Knight’s helmet. Slowly, the tin shoulders straightened.', grump: 'The Knight stamps one left foot, and then the other left foot!', bye: 'I... I can talk! Is this what my voice sounds like? It’s rather nice!', then: 'The last page must be behind that gate.' },
  },
};
