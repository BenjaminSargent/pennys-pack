// Book Two, chapter four, The Paper Sea: a captain's log, a course to follow in order, and guessing what comes next.
const CHAPTER = { title: 'Chapter Four: The Paper Sea', blurb: 'The waves are made of paper, and so is the boat.<br>What could possibly go wrong?' };
const INTRO = [
  { title: 'The edge of the woods', text: ['The trees stop, and the world opens up. In front of them lies an enormous sea, but there isn’t a drop of water in it. Every wave is a folded sheet of blue paper, and they rustle as they roll up the beach.'] },
  { title: 'Folded, not built', text: ['A little boat is waiting at the end of the pier. It has been folded out of a single page, as neatly as a birthday hat.', 'Sally sniffs it. “Is it safe?” Virgil thinks about this for a long time. “As long as nobody sneezes,” he says. Everybody turns to look at {dragon}.'] },
];
const CLUES = {
  log1: { title: 'The captain’s log: Monday', text: ['Day one. I found this boat on the beach, so I suppose that makes me the captain. I saluted myself.', 'The bag of words is heavier than I expected. “Mushroom” weighs hardly anything, but “lost” is as heavy as a stone.'] },
  log2: { title: 'The captain’s log: Tuesday', text: ['Day two. For anyone who comes after me, here is the safe way across.', 'Sail to Teapot Rock first, but don’t stop there, because it leaks. The whirlpool comes after the Sleeping Whale, not before it. Between the rock and the whirlpool, you will pass the Whale, so tiptoe.', 'When you’re safely past the whirlpool, look for the lighthouse. It ought to be shining. I hope that it’s shining.'] },
  octo: { title: 'What Octopus overheard', text: ['She stopped here on Wednesday, and she talked to herself the whole time.', 'She said, “If I can only find the right words, then he’ll be proud of me.” Then she shook her head and said, “No. I don’t need him.”', 'But she said it eight times, and I should know. I counted on my arms.'] },
  keeper: { title: 'The lighthouse keeper’s notebook', text: ['Thursday. A storm of torn paper. My lamp blew out, and I couldn’t light it again. I heard a small voice calling in the dark, but I couldn’t show her the way.', 'Friday. I found a paper boat on the rocks, ripped in half. There was nobody in it.', 'There were inky paw prints on the sand, though, so I know that she reached the shore. She was limping.'] },
  log3: { title: 'The captain’s log: the last page', ink: true, text: ['I don’t know what day it is. My boat is gone, and half my words blew away in the storm. But I held on to “brave” with both paws.', 'I can see the edge of the story from here. It’s just a huge white page, standing up like a wall.', 'I thought I’d feel happy. But I keep looking back at the sea, in case somebody is coming. That’s silly, isn’t it?'] },
};
const PUZZLES = {
  boat: { title: 'Every boat needs a name', choice: true, text: ['“It’s bad luck to sail in a boat without a name,” says Virgil. Disa has already found a crayon.', 'What will Penny write on the side of the boat?'], options: [
    { say: 'The Soggy Sock', set: { boat: 'The Soggy Sock' }, why: 'THE SOGGY SOCK. Sally laughs so hard that she falls into a wave. Luckily, it’s only paper.' },
    { say: 'The Silver Wave', set: { boat: 'The Silver Wave' }, why: 'THE SILVER WAVE. Disa says that it sounds like the beginning of a song.' },
    { say: 'The Brave Biscuit', set: { boat: 'The Brave Biscuit' }, why: 'THE BRAVE BISCUIT. All five dogs salute. It’s the finest name that they’ve ever heard.' }] },
  course: { title: 'Setting the course', order: true, book: true, text: ['The wind is rising, and the paper sail snaps open. “Which way, Captain?” shouts Zero, and it takes Penny a moment to realize that he means her.', 'The safe way across is in Tuesday’s log. Tap the places in the order that the boat should pass them.'],
    options: [{ say: 'Teapot Rock' }, { say: 'The Sleeping Whale' }, { say: 'The whirlpool' }, { say: 'The lighthouse' }], hint: 'The boat rocks from side to side. That isn’t what comes next! Check Tuesday’s log, and look for the words “after” and “between.”', done: 'They tiptoe past the Whale, who mumbles something about breakfast. They swing around the whirlpool. And there, far away, is the shape of a lighthouse. But its light isn’t shining.' },
  predict: { title: 'What happened next?', book: true, text: ['Octopus points one of his arms at the sky. Clouds are piling up like crumpled paper. “It looked just like that on Wednesday night,” he says. “She sailed off all the same.”', 'Penny thinks about the lighthouse with no light. What do you predict that they’ll find there?'], options: [
    { say: 'Inkling, having a party', why: 'Look at the clues: a storm, a small boat, and no light to guide it. Does that sound like the beginning of a party?' },
    { say: 'Signs that Inkling’s boat was in trouble', ok: true, why: 'That’s a good prediction. A storm is coming, the lamp is out, and paper boats aren’t very strong. Let’s hurry.' },
    { say: 'Nothing, because she turned back', why: 'Octopus said that she sailed off all the same. So did she turn back?' }] },
  why: { title: 'Reading between the lines', book: true, text: ['Sometimes a writer doesn’t tell you exactly how she feels. You have to work it out from the things that she does.', 'Inkling keeps looking back at the sea. And she told herself eight times that she doesn’t need Jack. What does that tell you?'], options: [
    { say: 'She really doesn’t need anybody.', why: 'If that were true, would she have to say it eight times? And who is she looking for?' },
    { say: 'She’s hoping that Jack will come for her.', ok: true, why: 'Yes. She never says so. But she’s watching the sea “in case somebody is coming.” And somebody IS coming.' },
    { say: 'She has forgotten where she put her boat.', why: 'She knows exactly what happened to her boat. The storm took it. Look at what she does, again and again.' }] },
};
const END = [
  ['jack', 'She held on to the word “brave.” That’s the word that I gave her.'],
  ['zero', 'Then she has been carrying a piece of you the whole time.'],
  ['jack', 'I didn’t stop writing because I was bored. I’m ready to tell you now.'],
  ['penny', 'We’re listening.'],
  ['jack', 'It would be easier to show you. It’s all in there, behind that page.'],
  ['penny', 'Come on, pack. We’re going inside a story.'],
];
export const T4 = {
  book: 2, CHAPTER, INTRO, CLUES, PUZZLES, key: 'pack-chapter10', allDone: 'The edge of the story!', friends: 2, outro: 'Why did Jack stop writing?',
  size: [54, 21], start: [4, 9],
  rooms: [[1, 6, 9, 12], [12, 6, 20, 11], [23, 4, 36, 13], [39, 4, 51, 12], [38, 15, 51, 19]],
  doors: [{ id: 'anchor', kind: 'plank', box: [10, 8, 11, 9] }, { id: 'chart', kind: 'plank', box: [21, 8, 22, 9] }, { id: 'net', kind: 'net', box: [37, 8, 38, 9] }, { id: 'fog', kind: 'fog', box: [44, 13, 45, 14] }],
  gems: [[2, 7], [2, 11], [8, 12], [13, 11], [19, 6], [24, 5], [35, 5], [24, 12], [35, 13], [40, 11], [50, 11], [39, 19], [50, 19], [50, 15]],
  look: { grout: '#d9c08c', floor: ['#ecd9a6', '#e6d19c', '#f1e0b2', '#dfc992'], wall: ['#3f7fb0', '#3a76a5'], moss: 2, trim: ['#2d5f88', '#a8dcf4'], rock: ['#4a92c4', '#66abd6'], sea: true, void: '#2f6f9f', patches: [{ box: [12, 6, 20, 11], grout: '#c9c4d8', floor: ['#f6f3ff', '#efebfa', '#faf8ff', '#e9e4f5'] }] },
  dim: '#a9b0d0', bright: '#f0e6d4', brightBy: 'keeper', friendly: ['cat', 'ember'], lamps: [], npcs: [],
  decor: [{ kind: 'palm', at: [3, 10] }, { kind: 'palm', at: [7, 7] }, { kind: 'sail', at: [15, 7] }, { kind: 'crate', at: [13, 9] }, { kind: 'palm', at: [25, 11] }, { kind: 'palm', at: [34, 6] }, { kind: 'crate', at: [28, 5] }, { kind: 'lighthouse', at: [44, 6] }, { kind: 'palm', at: [50, 5] }, { kind: 'crate', at: [40, 5] }, { kind: 'palm', at: [40, 17] }, { kind: 'blot', at: [47, 18] }, { kind: 'blot', at: [49, 17] }],
  steps: [
    { id: 'log1', note: 'log1', at: [6, 9], goal: 'Read the captain’s log', after: [['jack', 'She saluted herself. I would have saluted her.']], puzzles: ['boat'] },
    { id: 'anchor', need: 'smash', soft: true, at: [10, 8.5], stand: [9, 8], goal: 'Get the boat ready to sail', see: 'The anchor is stuck in the sand, and the gangplank is tied down.', ask: 'Who has the muscles to pull up an anchor? Gently, please. It’s a PAPER boat.', win: ['sally', 'Heave... ho! I didn’t rip anything! Well, almost nothing.'] },
    { id: 'chart', note: 'log2', at: [17, 9], goal: 'Look at the log on the deck', after: [['penny', 'She left directions, in case somebody followed her.']], puzzles: ['course'], end: [['virgil', 'Land ahoy!']] },
    { id: 'octo', fight: 'octo', at: [32, 9], stand: [29, 9], clue: 'octo', goal: 'Find out who is groaning', after: [['jack', 'She thinks I wouldn’t be proud of her?']], puzzles: ['predict'] },
    { id: 'net', need: 'lock', at: [37, 8.5], stand: [36, 8], goal: 'Cross to the lighthouse', see: 'An old fishing net is stretched across the bridge. It must have a hundred knots in it!', ask: 'Who is clever at untying things?', win: ['jack', 'Every knot is just a lock that has been sat on.'] },
    { id: 'keeper', fight: 'keeper', at: [48, 9], stand: [45, 9], clue: 'keeper', goal: 'Visit the dark lighthouse', after: [['penny', 'She was hurt, and she still kept going.'], ['jack', 'We have to go faster.']] },
    { id: 'fog', need: 'song', at: [44.5, 13], stand: [44, 12], goal: 'Find a way through the fog', see: 'I can’t even see my own feet. If we get separated, we’ll never find each other.', ask: 'Who could make a sound that we can all follow, like a foghorn?', win: ['disa', 'AROOOOOO! Follow my voice! AROOOOOO!'] },
    { id: 'log3', note: 'log3', at: [42, 17], goal: 'Look at the page on the beach', before: [['{dragon}', 'Peep!'], ['penny', 'I see it, too. Come on, {dragon}. Make it glow.']], after: [], puzzles: ['why'], end: END },
  ],
  critters: {
    octo: { name: 'Octopus', flat: true, size: 38, scale: 1, mood: 10, need: 'virgil', side: -1, home: [34, 11], hello: 'Ohhhh. Uuuugh. Please don’t mention food. Is the island still moving, or is it only me?', hint: 'It is rather embarrassing for an octopus to be seasick. The waves won’t stop rocking his island, and nobody ordinary can tell a wave what to do. It would take a spell.', solved: 'Virgil whispered to the waves, and they smoothed themselves out like a freshly made bed.', grump: 'Octopus turns green, then purple, then green again!', bye: 'Oh, what a relief. I would shake your hand, but you’d have to choose one.', then: 'The lighthouse is just across that bridge.' },
    keeper: { name: 'The Lighthouse Keeper', flat: true, size: 44, scale: 1, mood: 11, need: 'zero', side: -1, home: [50, 8], hello: 'Go away! The lighthouse is closed! What use is a keeper who can’t even keep a light?', hint: 'She blames herself for what happened in the storm. Her lamp has been out ever since. Perhaps somebody who glows could give her a flame to start it again, and tell her that it wasn’t her fault.', solved: 'Zero shared his glow with the old lamp. “You didn’t make the storm,” he told her. A golden beam swept out across the sea.', grump: 'The Keeper wraps her wings around the cold lamp and turns away!', bye: 'Look at it shine! Nobody will be lost on MY sea tonight.', then: 'There’s a beach below us, but the fog is so thick!' },
  },
};
