// Book Two, chapter six, The Last Page: Inkling, the Scribble, and an ending made out of everything that Penny chose.
const CHAPTER = { title: 'Chapter Six: The Last Page', blurb: 'Inkling has all the words in the world.<br>So why can’t she finish her story?' };
const INTRO = [
  { title: 'Where the pencil stops', text: ['The pencil lines get thinner and thinner, and then they stop. It’s only white, in every direction, like a field after the very first snow.', '“This is as far as I got,” whispers Jack.'] },
  { title: 'A mountain of words', text: ['But it isn’t empty. There are words everywhere! They’re stacked in wobbly towers and scattered across the ground.', 'Somewhere ahead of them, a pen is scratching. Scritch, scritch. Then it stops, and somebody sighs.'] },
];
const CLUES = {
  wall: { title: 'Words on the wall', text: ['GO AWAY. I’M NEARLY FINISHED. I ONLY NEED ONE MORE WORD.', 'I know that I shouldn’t have taken them.', 'If you see a big, dark, scribbly thing, don’t listen to it. It says the same things that he wrote in the margin. It has been getting bigger.'] },
  scribble: { title: 'What the Scribble was', text: ['When its last knot came undone, there was nothing in the middle at all. There was only a crumpled bit of paper, with a pencil line that said: “It isn’t good enough.”', 'Jack looked at it for a while. “I made that, too,” he said.'] },
  drafts: { title: 'Inkling’s endings', text: ['ENDING ONE. Inkling found a mountain of gold, and she was very rich. (But who would she spend it with?)', 'ENDING TWO. Inkling became the queen of the whole world, and everyone had to do as she said. (But then nobody would be her friend on purpose.)', 'ENDING THREE. Inkling went to sleep, and it was all a dream. (No. I’m NOT a dream. I’m real. I am.)'] },
  inkling: { title: 'What Inkling said', text: ['I used to be angry with you. Then I was only sad.', 'But I’m not a very good writer, Jack. I cross everything out.', 'You said that you do, too. You said that EVERYBODY does. Why didn’t anybody tell me that?'] },
};
const TALE = (title, text, end) => ({ tale: { title, text }, set: { end } });
const PUZZLES = {
  drafts: { title: 'What is missing?', book: true, text: ['Penny reads the three endings, and the little notes that Inkling wrote beside them. In every single one, something is missing.', 'What is it?'], options: [
    { say: 'Something exciting', why: 'A mountain of gold and a queen are both quite exciting! Read what she wrote in the brackets.' },
    { say: 'Somebody to share it with', ok: true, why: 'Yes! “Who would she spend it with?” “Nobody would be her friend.” She set out to find something, and it was never a THING at all.' },
    { say: 'A longer word than “mountain”', why: 'She has every word she could ever need. It’s the notes in the brackets that tell you what’s wrong.' }] },
  poem: { title: 'The door at the end', order: true, text: ['There’s a door standing all by itself in the whiteness. When Disa hums, words appear on it, one line at a time.', '“A story is not a race to be ___. / It doesn’t go bad if it isn’t yet ___. / So cross it all out, and begin it ___, / And read it aloud to the ones who are ___.”'],
    options: [{ say: 'won' }, { say: 'done' }, { say: 'again' }, { say: 'friends' }, { say: 'perfect', no: true, why: 'It’s a fine word, but it doesn’t rhyme with anything here. Perhaps that’s the whole point.' }],
    hint: 'The letters shiver and fade. Try the line out loud, with your word at the end.', done: 'The door swings open. On the other side, somebody very small jumps up and knocks over a tower of words.' },
  ending: { title: 'How should it end, Penny?', choice: true, text: ['Jack holds the pencil in his teeth. Inkling holds the page flat.', '“You choose,” Jack says to Penny. “You’re the one who got us here.” What did Inkling do, after she found her friends?'], options: [
    { say: 'She opened a library for unfinished stories.', why: 'Inkling claps her inky paws. “So that nobody has to wait in the middle ever again!”',
      ...TALE('A place for the middles', ['They build it that very afternoon, out of paper and pencil lines. There’s a shelf for stories that got stuck, and a cushion for anyone who feels stuck themselves.', 'Owl comes all the way from the Library Below to have a look. “HOO would have thought of this?” she says. “It’s wonderful.”'], 'She opened a library for stories that had got stuck in the middle. The door was never locked, the kettle was always on, and nobody was ever laughed at, except in the funny parts.') },
    { say: 'She sailed away on a new adventure, with a crew.', why: 'Inkling salutes. “This time,” she says, “I won’t have to salute myself.”',
      ...TALE('All aboard', ['The boat is mended with a lot of glue. The Knight climbs in, and so does Cardboard Dragon, who promises to keep his tail out of the water.', 'Octopus offers to steer. “I can hold the wheel, the map, the telescope, and five sandwiches,” he says. He has already taken a spoonful of ginger.'], 'She sailed off to see what was on the next page, and the one after that. But this time she had a crew, and whenever she looked back, there was somebody on the shore, waving.') },
    { say: 'She went home with the pack, to live next door to Smudge.', why: 'Inkling can’t say anything at all. She only nods, very fast, and drips a little.',
      ...TALE('The house with a door', ['Smudge clears out the room beside her own. Goat brings a rug, and promises that he hasn’t nibbled it. Bear Cub brings a potato. “It isn’t a hot one,” he says proudly.', 'Jack draws the front door himself. It takes him nine tries. It’s a bit crooked, and the handle is on the wrong side.'], 'She moved into a little house next door to a mouse and a dragon. It had a crooked front door, drawn by a friend, and on most evenings there was somebody knocking on it.') }] },
  title: { title: 'One last thing', choice: true, text: ['“It can’t be called The Story With No Ending anymore,” says Zero. “It has one.”', 'Jack turns back to the very first page, where there’s a big empty space at the top. What should the story be called?'], options: [
    { say: 'The Bravest Drop of Ink', set: { title: 'The Bravest Drop of Ink' }, why: 'Jack writes it down in his best handwriting. It’s still a bit wobbly. Nobody minds.' },
    { say: 'Inkling and the Missing Word', set: { title: 'Inkling and the Missing Word' }, why: 'Jack writes it down in his best handwriting. It’s still a bit wobbly. Nobody minds.' },
    { say: 'The Friend at the End of the Page', set: { title: 'The Friend at the End of the Page' }, why: 'Jack writes it down in his best handwriting. It’s still a bit wobbly. Nobody minds.' }] },
};
const HATCH = [
  { title: 'The words go home', text: ['Inkling turns her bag upside down and shakes it. Thousands of words come tumbling out! They whirl up into the air like a flock of starlings, and off they fly.', '“Mushroom” goes back to Toad’s sign. The poem goes back to its door. Dash’s letters fill up with names and streets, and “do not” lands exactly where it belongs, right beside the soap.'] },
];
// The finished book: Jack's first page, Penny's choices, and the ending. It can be read again from the title card.
export const BOOK = [
  ['Page one', ['Once upon a time there was a little creature made out of ink. Her name was Inkling, and she was braver than anybody knew.', 'She lived in a house with no door. Every night she looked at the moon and thought, “There must be something out there for me to find.” So one morning she packed a sandwich, and she set out to find it.']],
  ['Page two', ['She came to a bridge. A dragon opened his terrible jaws, and then... he asked if she wanted to play. He wasn’t wicked at all. He had only been waiting for somebody to ask.', 'Next she met a knight with two left feet. {line} he said, and he meant it.']],
  ['Page three', ['A storm blew up, and Inkling’s boat was torn in half. She lost nearly everything. She was alone at the edge of the world, with only one small word to hold on to, and the word was “brave.”', '{word}, she saw a light on the water. It was a boat called {boat}, and there was a girl standing at the front of it. Beside her were five dogs, a cat, and a tiny dragon named {dragon}.']],
  ['Page four', ['One of the dogs jumped out before the boat had even stopped. He was small, and he was {jack}, and he was crying. “I’m sorry that I’m late,” he said.', 'And Inkling understood what she had set out to find, all that time ago. It wasn’t a treasure, or a castle, or a crown. It was somebody who would come back for her.']],
  ['The last page', ['{end}', 'THE END', 'Written by Jack and Inkling, with help from Penny, who never stopped reading.']],
];
const END = [
  ['Inkling', 'It’s finished. It’s got an ending. It’s got a crooked bit in the middle, and I love it.'],
  ['jack', 'It isn’t perfect.'],
  ['Inkling', 'No. It’s better than that. It’s done, and it’s ours.'],
  ['sally', 'Read the dragon part again! Do the VOICE!'],
  ['{dragon}', 'Peep!'],
  ['penny', 'All right, everybody. Get comfortable. Once upon a time...'],
];
export const T6 = {
  book: 2, CHAPTER, INTRO, CLUES, PUZZLES, HATCH, BOOK, key: 'pack-chapter12', allDone: 'The words are home!', friends: 1, theEnd: true, outro: 'Every word is back where it belongs, and one story finally has an ending.<br>You can read it whenever you like!',
  size: [57, 19], start: [4, 9],
  rooms: [[1, 6, 9, 12], [12, 4, 27, 13], [28, 8, 29, 9], [30, 4, 39, 13], [42, 3, 55, 14]],
  doors: [{ id: 'ink', kind: 'ink', box: [10, 8, 11, 9] }, { id: 'poem', kind: 'song', box: [40, 8, 41, 9] }],
  gems: [[2, 7], [2, 12], [8, 12], [13, 5], [26, 5], [13, 12], [26, 12], [31, 5], [38, 12], [31, 12], [43, 4], [54, 4], [54, 13], [43, 13]],
  look: { grout: '#e6e4ee', floor: ['#fdfdff', '#faf9fd', '#ffffff', '#f6f5fb'], wall: ['#d9d6e6', '#d3d0e1', '#dfdcea'], moss: 2, trim: ['#b3afc8', '#f4f2fb'], rock: ['#eceaf4', '#e2dfed'], void: '#e3e1ec' },
  dim: '#a8a2c4', bright: '#fbf3e6', brightBy: 'ending', dark: { id: 'dark', box: [30, 4, 39, 13] }, friendly: ['cat', 'ember'], lamps: [], npcs: [],
  decor: [{ kind: 'words', at: [3, 7], v: 0 }, { kind: 'words', at: [8, 7], v: 1 }, { kind: 'words', at: [15, 6], v: 2 }, { kind: 'words', at: [25, 11], v: 0 }, { kind: 'blot', at: [17, 11] }, { kind: 'blot', at: [6, 11] }, { kind: 'words', at: [32, 11], v: 1 }, { kind: 'words', at: [37, 5], v: 2 }, { kind: 'words', at: [44, 5], v: 0 }, { kind: 'words', at: [53, 11], v: 1 }, { kind: 'words', at: [47, 13], v: 2 }, { kind: 'quill', at: [52, 5] }],
  steps: [
    { id: 'wall', note: 'wall', at: [6, 9], goal: 'Read what Inkling wrote', after: [['jack', 'The same things that I wrote in the margin? Oh, Inkling.']] },
    { id: 'ink', need: 'magic', at: [10, 8.5], stand: [9, 8], goal: 'Cross the wall of ink', see: 'She has made a wall out of ink. It’s taller than I am, and it’s still wet.', ask: 'Who knows a good drying spell?', win: ['virgil', 'It didn’t want to be a wall. Walls so rarely do.'] },
    { id: 'scribble', fight: 'scribble', at: [22, 8], stand: [19, 8], clue: 'scribble', goal: 'Stand up to the Scribble', after: [['zero', 'A worry can look as big as a house. It’s still only made of paper.']] },
    { id: 'dark', need: 'light', at: [30, 8.5], stand: [29, 8], goal: 'Step into the shadow', see: 'The Scribble has left a shadow behind it. I can hear somebody writing on the other side.', ask: 'Who will light the way for Jack?', win: ['zero', 'We are right beside you, Jack. All of us.'] },
    { id: 'drafts', note: 'drafts', at: [35, 8], goal: 'Look at the crossed-out pages', after: [], puzzles: ['drafts'] },
    { id: 'poem', need: 'song', at: [41, 8.5], stand: [39, 8], puzzle: 'poem', goal: 'Open the last door', see: 'It’s a door without a house. I think that she’s right behind it.', ask: 'Who could knock on it with a song?', win: ['disa', 'I’d like that written on my wall, please. In very big letters.'] },
    { id: 'inkling', fight: 'inkling', at: [50, 8], stand: [47, 8], clue: 'inkling', goal: 'Find Inkling', after: [['jack', 'I’m not leaving this time. Shall we finish it together?'], ['Inkling', 'Yes. But I’ve used up all my ideas.'], ['jack', 'That’s all right. We know somebody who is good at endings.']] },
    { id: 'ending', choice: 'ending', then: 'title', talk: true, at: [51, 6], stand: [50, 7], goal: 'Help them to finish the story', before: [['Inkling', 'Penny? Will you help us with the last part?']], after: [], end: END },
  ],
  critters: {
    scribble: { name: 'The Scribble', flat: true, size: 62, scale: 1, mood: 12, need: 'sally', side: -1, home: [24, 11], gone: true, hello: 'It’s NO GOOD. Nobody will LIKE it. You should just GIVE UP.', hint: 'It’s one enormous tangle of loops and knots, and it grows whenever somebody stands still and listens to it. So don’t stand still! Somebody fast and fearless could run straight through the middle and pull it all apart.', solved: 'Sally grabbed a loose end in her teeth and RAN. Round and round she went, and the whole Scribble came unraveled behind her like an old sweater.', grump: 'The Scribble twists itself into an even bigger knot and mutters!', bye: 'But what if... it isn’t... good... enough...', then: 'It’s gone. But look how dark it is up ahead.' },
    inkling: { name: 'Inkling', flat: true, size: 30, scale: 1, mood: 12, need: 'jack', side: -1, home: [51, 6], hello: 'Don’t come any closer! These are MY words! I need them! You can’t have them until I find the right one!', hint: 'She’s holding on to her bag with both paws, and she’s shaking. There is only one member of this pack that she has been waiting for. It has been six years.', solved: 'Jack stepped out in front of everybody and put his paw down next to hers. They matched. “Hello, Inkling,” he said. “I’m late.”', grump: 'Inkling splashes ink in every direction!', bye: 'You came back. You really came back. I was only about... two thousand days from giving up on you.', then: 'Penny, I think they need you.' },
  },
};
