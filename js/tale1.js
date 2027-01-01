// Book Two, The Story With No Ending. Chapter one, The Blank Sign: words go missing, and the reader has to work out which ones.
// {dragon}, {boat} and so on are filled in from Penny's own choices (see `mine` in main.js). ___ is a gap for a word tile.
const CHAPTER = { title: 'Chapter One: The Blank Sign', blurb: 'The lanterns are glowing again.<br>But now somebody is stealing the WORDS.' };
const INTRO = [
  { title: 'One week later', text: ['It has been a whole week since the lanterns came back on. Every evening, golden light pours down the stairs, and somebody always starts to sing.', 'Penny thinks that the trouble under the hill is finally over. She is wrong about that.'] },
  { title: 'A small, sparkly problem', text: ['Smudge is waiting by the market gate, and she looks tired. The baby lantern dragon is sitting on her head.', '“It sneezed on my breakfast,” she says. “It sneezed on my bed. I love it dearly, Penny, but I need a nap. Could it go exploring with you today?”'] },
];
const CLUES = {
  menu: { title: 'Toad’s soup sign', text: ['TODAY’S SOUP IS MUSHROOM. IT IS VERY HOT, SO BLOW ON IT FIRST.', 'PLEASE DO NOT EAT THE SOAP.', 'Four of the words had vanished. In every gap, the wood was perfectly clean, as if nothing had ever been painted there.'] },
  goat: { title: 'What Goat noticed', text: ['The sign was fine at breakfast time. I read it myself, twice, because I like to read about soup.', 'When I came back at noon, the words “do not” were gone. So I ate the soap. I was only being polite.', 'There was a splash of wet ink under the sign. It was still shiny.'] },
  letter: { title: 'The letter in the shell', text: ['The envelope used to have an address, but now it only says: “To ______, at the ______ by the ______.”', 'In one corner there is a paw print, stamped in black ink. It has four round toes, and the smallest toe has a tiny notch in it.'] },
  secret: { title: 'The secret writing', ink: true, text: ['Words I have so far: brave, lost, mushroom, hot, do, not, lantern, and seventeen kinds of soup.', 'Words I still need: I don’t know. That is the whole problem.', 'I only want to find out how it ends. Is that so terrible?'] },
};
const PUZZLES = {
  name: { title: 'The dragon needs a name', choice: true, text: ['“I’ve been calling it Um,” Smudge admits. “As in, ‘Um, please don’t set fire to that.’ It deserves something better.”', 'The little dragon hops onto Penny’s shoulder. It is as warm as a cup of cocoa. What will she call it?'], options: [
    { say: 'Ember', set: { dragon: 'Ember' }, why: '“Ember!” The dragon sneezes one perfect golden spark. It likes that name.' },
    { say: 'Pickle', set: { dragon: 'Pickle' }, why: '“Pickle!” The dragon giggles until smoke comes out of its ears. It likes that name.' },
    { say: 'Marmalade', set: { dragon: 'Marmalade' }, why: '“Marmalade!” The dragon turns three circles and purrs. It likes that name.' },
    { say: 'Sparky', set: { dragon: 'Sparky' }, why: '“Sparky!” The dragon lights up like a birthday candle. It likes that name.' }] },
  menu: { title: 'The sign with holes in it', order: true, text: ['TODAY’S SOUP IS ___. IT IS VERY ___, SO BLOW ON IT FIRST.', 'PLEASE ___ EAT THE SOAP.', 'Which words are missing? Tap them in the order that they belong.'],
    options: [{ say: 'MUSHROOM' }, { say: 'HOT' }, { say: 'DO NOT' }, { say: 'COLD', no: true, why: 'Would you need to blow on cold soup? Read the words around the gap.' }, { say: 'ALWAYS', no: true, why: 'Always eat the soap? That would be a terrible sign! Read it again.' }],
    hint: 'That word doesn’t fit in this gap. Read the whole sentence with the word in it.', done: 'The sign makes sense again! Toad runs to fetch his paintbrush.' },
  rhyme: { title: 'The door that forgot its poem', order: true, text: ['The door clears its throat. “I always say a poem before I open. But somebody has stolen the ends of my lines!”', '“I stand here all day, and I stand here all ___, / I open for friends, and I shut myself ___. / But where are my words? They have all flown ___! / Please help me remember what I want to ___.”'],
    options: [{ say: 'night' }, { say: 'tight' }, { say: 'away' }, { say: 'say' }, { say: 'evening', no: true, why: 'Evening has the right meaning, but it doesn’t rhyme with tight.' }],
    hint: 'The door shakes its head. The word has to make sense AND rhyme.', done: '“That’s it! That’s my poem!” The door is so happy that it opens without being asked.' },
  who: { title: 'What do the clues tell us?', book: true, text: ['Penny opens her clue book. Goat saw something, there was something in the letter, and now there is this secret message.', 'Which of these can she be sure about?'], options: [
    { say: 'The thief wants to finish something.', ok: true, why: 'Yes! The message says, “I only want to find out how it ends.” The thief needs words to finish something.' },
    { say: 'The thief is hungry for soup.', why: 'There are a lot of soup words in the list. But the thief took the words and left the soup! Read the secret writing again.' },
    { say: 'The thief came at night.', why: 'Goat read the whole sign at breakfast, and the words were gone by noon. So was it really night?' }] },
};
const END = [
  ['zero', 'A thief who steals words, and signs with a paw print. We need to find out whose paw it is.'],
  ['sally', 'Easy! Everybody step in the ink, and we’ll compare.'],
  ['penny', 'Virgil’s toes are too long. Zero’s are too square. Sally’s are... Sally, please stop stamping.'],
  ['disa', 'Mine are pointy. So that only leaves...'],
  ['virgil', 'Four round toes, with a tiny notch in the smallest one. Oh dear.'],
  ['penny', 'Jack? This looks exactly like YOUR paw.'],
  ['jack', 'It wasn’t me! I promise! But I think... no. Never mind. It’s impossible.'],
];
export const T1 = {
  book: 2, CHAPTER, INTRO, CLUES, PUZZLES, key: 'pack-chapter7', allDone: 'Whose paw is it?', friends: 2, outro: 'Is Jack the thief? What isn’t he telling us?',
  size: [49, 22], start: [5, 8],
  rooms: [[1, 5, 10, 12], [11, 8, 12, 9], [13, 4, 29, 13], [32, 4, 47, 11], [32, 15, 47, 20], [15, 16, 29, 20]],
  doors: [{ id: 'crates', kind: 'crates', box: [30, 8, 31, 9] }, { id: 'ink', kind: 'ink', box: [39, 12, 40, 14] }, { id: 'rhyme', kind: 'song', box: [30, 17, 31, 18] }],
  gems: [[2, 6], [2, 12], [9, 11], [14, 12], [20, 5], [28, 5], [27, 13], [33, 5], [46, 5], [33, 11], [46, 19], [33, 20], [28, 20], [16, 17]],
  look: { grout: '#6f7f7a', floor: ['#9db3a8', '#96aca2', '#a5bab0', '#8fa59b'], wall: ['#5b6f8a', '#546882', '#637894', '#4d6079'], moss: .9, trim: ['#34465e', '#8fb0c4'], rock: ['#26374a', '#2d4055'], rug: [18, 17, 5, 3] },
  dim: '#c4b4c0', bright: '#d6c8c6', brightBy: 'ink', friendly: ['cat', 'ember'],
  lamps: [{ id: 'a', at: [3, 8], k: 1, r: 150, on: true }, { id: 'b', at: [26, 5], k: 1, r: 150, on: true }, { id: 'c', at: [35, 5], k: 1, r: 150, on: true }, { id: 'd', at: [45, 16], k: 1, r: 150, on: true }],
  npcs: [{ id: 'smudge', at: [8, 7] }, { id: 'toad', at: [15, 6] }],
  decor: [{ kind: 'stall', at: [22, 5], color: ['#d9453f', '#fff1d0'], goods: 'soup' }, { kind: 'shroom', at: [14, 10], k: 1, color: 'pink' }, { kind: 'shroom', at: [24, 13], k: 1, color: 'blue' }, { kind: 'stall', at: [40, 5], color: ['#7a5cd6', '#fff1d0'], goods: 'things' }, { kind: 'sign', at: [34, 9] }, { kind: 'sign', at: [46, 9] }, { kind: 'crate', at: [28, 11] }, { kind: 'crate', at: [33, 7] }, { kind: 'blot', at: [36, 18] }, { kind: 'blot', at: [43, 17] }, { kind: 'shroom', at: [16, 20], k: 1, color: 'gold' }, { kind: 'blot', at: [26, 18] }],
  steps: [
    { id: 'name', talk: true, at: [8, 7], stand: [7, 8], goal: 'Talk to Smudge', before: [['Smudge', 'Good morning, Penny! There’s just one thing. It still hasn’t got a name.']], puzzles: ['name'], end: [['Smudge', 'Have fun, {dragon}. Try not to sneeze on anything important.'], ['{dragon}', 'Peep!']] },
    { id: 'menu', board: true, talk: true, who: 'toad', at: [18, 7], stand: [18, 8], goal: 'Find out why Toad is shouting', before: [['Toad', 'My sign! My beautiful sign! It’s full of HOLES!'], ['penny', 'Let me look. Maybe I can work out which words are missing.']], puzzles: ['menu'], note2: 'menu', end: [['Toad', 'Oh no. The soap. I think that somebody has already eaten the soap.']] },
    { id: 'goat', fight: 'goat', at: [25, 9], stand: [22, 9], clue: 'goat', goal: 'Follow the trail of bubbles', after: [['penny', 'So it happened between breakfast and noon. And the thief left ink behind.']] },
    { id: 'crates', need: 'smash', at: [30, 8.5], stand: [28, 8], goal: 'Get past the pile of crates', see: 'None of the labels have any words on them, so everything has been delivered to the wrong place!', ask: 'Who is strong enough to clear all of this?', win: ['sally', 'SALLY SMASH! Oh, look. That one was pillows.'] },
    { id: 'dash', fight: 'dash', at: [42, 8], stand: [39, 8], clue: 'letter', goal: 'Help the lost mail carrier', after: [['zero', 'A paw print? Then the thief must be a dog.'], ['jack', 'Lots of critters have paws! Can we go now?']] },
    { id: 'ink', need: 'magic', at: [39.5, 13], stand: [39, 11], goal: 'Find a way past the ink', see: 'That puddle is as deep as a bathtub, and it’s wobbling. I don’t think we should touch it.', ask: 'Who could make it disappear without getting wet?', win: ['virgil', 'A simple drying spell. I use it on my beard.'] },
    { id: 'rhyme', need: 'song', at: [30, 17.5], stand: [32, 17], puzzle: 'rhyme', goal: 'Cheer up the sad door', see: 'I’ve never heard a door cry before. It says that it has lost its poem.', ask: 'Who knows all about poems and songs?', win: ['disa', 'Never steal a rhyme. That’s the first rule of being a bard.'] },
    { id: 'secret', note: 'secret', at: [20, 18], goal: 'Look at the blank paper on the rug', before: [['penny', 'There’s nothing on it. But why would somebody leave an empty page?'], ['{dragon}', 'Peep! Peep peep!'], ['penny', 'Wait. When {dragon} leans close, I can see something shining!']], after: [], puzzles: ['who'], end: END },
  ],
  critters: {
    goat: { name: 'Goat', flat: true, size: 34, scale: 1, mood: 9, need: 'zero', side: -1, home: [27, 7], hello: 'Baaa-HIC! Go away! Every time I open my mouth, a bubble comes out!', hint: 'Goat has a terrible tummy ache from all that soap. Is there somebody in the pack who can heal a sick friend?', solved: 'Zero’s healing glow settled Goat’s stomach. One last bubble floated up and went pop.', grump: 'Goat stamps his hooves and burps an enormous bubble!', bye: 'Thank you. From now on, I will only eat things that I have asked about first.', then: 'There’s more ink over there, past those crates.' },
    dash: { name: 'Dash the Mail Snail', flat: true, size: 34, scale: 1, mood: 10, need: 'jack', side: -1, home: [44, 6], hello: 'I’ve been going in circles since Tuesday! How can I deliver letters when nobody’s address has any words in it?', hint: 'Dash rustles whenever he moves. Something is stuck deep inside his shell, and it would take very quick, very quiet paws to get it out.', solved: 'Jack reached in and slid out a crumpled letter. Dash hadn’t even noticed that it was gone!', grump: 'Dash spins around on the spot, very slowly and very angrily!', bye: 'Oh, that’s much better. It has been tickling me for days.', then: 'The ink goes down that way. Look at the size of that puddle!' },
  },
};
