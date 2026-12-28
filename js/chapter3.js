// Chapter three, The Library Below: quiet, please. A recipe has to be followed in the right order.
const CHAPTER = { title: 'Chapter Three: The Library Below', blurb: 'Somebody has borrowed a very strange book.<br>And Sally must not smash ANYTHING.' };
const INTRO = [
  { title: 'Down, down, down', text: ['Behind the red curtain, the stairs curl down into the dark. The air smells like dust and old paper.', 'Penny holds the smudged library card tightly. Virgil has not said one word since they left the market.'] },
  { title: 'The Library Below', text: ['There are more books here than Penny has ever seen. Some are as big as doors. Some are as small as buttons.', 'Everything is so quiet that she can hear Sally’s tail wagging.'] },
];
const CLUES = {
  rules: { title: 'The library rules', text: ['WELCOME TO THE LIBRARY BELOW.', 'Rule one: Whisper. Rule two: No running, no rolling, and no zooming. Rule three: Never, ever SMASH.', 'Rule four: If you borrow a book, bring it back before the moon is full.'] },
  worm: { title: 'What Bookworm noticed', text: ['A gray critter came here three nights in a row. She always read the same book, and she always sat by the candle.', 'She copied down all the numbers. I heard her whisper, “Only nine more days.”', 'On the third night, she put the book in her bag. She left a button to pay for it.'] },
  label: { title: 'The torn label', text: ['There is an empty space on the shelf, exactly as wide as one book.', 'The label under it has been torn. It says: “How to Take Care of a Very Rare E...”', 'The rest of the word is missing.'] },
  record: { title: 'Owl’s record book', text: ['S. joined the library a very long time ago, on the first day of spring. She came with a friend, and they shared one chair.', 'They came every week until winter. Then they both stopped coming.', 'S. came back last week, all alone. She asked for a book about keeping something warm.'] },
  page: { title: 'A page from the missing book', text: ['“Keep it warm, day and night. Turn it over gently every evening, so that both sides stay cozy.”', '“Never let it roll off the bed. Never shake it to find out what is inside.”', '“When you hear tapping, do not be afraid. That means it is almost time.”'] },
};
const PUZZLES = {
  tea: { title: 'Tea for a sleepy door', order: true, text: ['The door yawns. “I only open for guests who bring me tea,” it says. A recipe is carved underneath:', '“First, warm the pot. Do not add the honey until the tea leaves are in. After the honey, pour in the hot water. Last of all, blow on it three times, so I do not burn my tongue.”', 'Tap the steps in the right order.'],
    options: [{ say: 'Warm the pot' }, { say: 'Drop in the tea leaves' }, { say: 'Add the honey' }, { say: 'Pour in the hot water' }, { say: 'Blow on it three times' }], hint: '“Bleh!” says the door. “That is not what comes next. Read the recipe again!”', done: 'Sluuurp. “Perfect,” says the door, and it swings open.' },
  what: { title: 'A very rare E...', text: ['Think about everything you have read. It must stay warm. It must be turned over. It must never roll off the bed.', 'What is S taking care of?'], book: true, options: [
    { say: 'An elephant', why: 'Hmm. It would be very hard to turn an elephant over every evening! Read the page again.' },
    { say: 'An egg', ok: true, why: 'Yes! An egg must be kept warm, and it can roll. And when something taps from the inside...' },
    { say: 'An eel', why: 'Hmm. An eel likes cold water, not a warm blanket. Read the page again.' }] },
};
const END = [
  ['sally', 'An EGG! Oops. I mean... an egg.'],
  ['zero', 'So that is why she needs the lights. They keep it warm.'],
  ['jack', 'But what kind of egg needs a whole market light?'],
  ['disa', 'Shh. Listen! Somebody is singing, down at the bottom of the stairs.'],
  ['virgil', 'I know that song.'],
  ['penny', 'How could you know it, Virgil?'],
  ['virgil', 'Because I helped to write it.'],
];
export const THREE = {
  CHAPTER, INTRO, CLUES, PUZZLES, key: 'pack-chapter3', allDone: 'What is in the egg?', friends: 3, outro: 'Whose song is it? The trail goes deeper...',
  size: [47, 24], start: [6, 6],
  rooms: [[1, 4, 9, 10], [12, 3, 32, 11], [20, 12, 21, 13], [12, 14, 32, 21], [35, 14, 45, 21]],
  doors: [{ id: 'gate', kind: 'wood', box: [10, 6, 11, 7] }, { id: 'tea', kind: 'song', box: [33, 17, 34, 18] }],
  gems: [[2, 7], [8, 10], [13, 10], [17, 6], [25, 10], [31, 7], [29, 10], [13, 20], [24, 21], [32, 20], [22, 15], [36, 15], [36, 20], [45, 15]],
  look: { grout: '#6b4a34', floor: ['#a87a50', '#a0734b', '#b08257', '#986c46'], wall: ['#5a4660', '#54415a', '#614c68', '#4c3b52'], moss: 2, trim: ['#5b3a20', '#a86b3c'], rock: ['#2f2436', '#382b40'], rug: [36, 16, 4, 4] },
  dim: '#7a6a86', bright: '#c9b8b0', brightBy: 'worm', dark: { id: 'dark', box: [12, 14, 32, 21] }, lamps: [], friendly: ['cat'], npcs: [],
  decor: [...[15, 19, 23, 27, 31].map((x, i) => ({ kind: 'shelf', at: [x, 4], v: i % 3 })), { kind: 'shelf', at: [3, 5], v: 1 }, { kind: 'candle', at: [13, 6] }, { kind: 'candle', at: [28, 6] }, { kind: 'candle', at: [8, 5] },
    { kind: 'shelf', at: [15, 15], v: 2 }, { kind: 'shelf', at: [26, 15], v: 0 }, { kind: 'shelf', at: [30, 15], v: 1 }, { kind: 'books', at: [13, 18] }, { kind: 'books', at: [27, 20] }, { kind: 'books', at: [30, 9] }, { kind: 'candle', at: [36, 18] }, { kind: 'candle', at: [41, 15] }, { kind: 'stairs', at: [43, 19] }],
  steps: [
    { id: 'rules', note: 'rules', board: true, at: [4, 9], goal: 'Read the library rules', after: [['sally', 'Rule three is about me, is it not?'], ['penny', 'You can do it, Sally. We will all be as quiet as mice.']] },
    { id: 'gate', need: 'smash', soft: true, at: [10, 6.5], stand: [9, 7], goal: 'Open the heavy door quietly', see: 'This door is very heavy. But remember rule three!', ask: 'Who is strong enough to push it gently?', win: ['sally', 'Look at me. I am being SO gentle.'], after: [['jack', 'I did not know that you could whisper.'], ['sally', 'Neither did I!']] },
    { id: 'worm', fight: 'worm', at: [25, 7], stand: [22, 7], clue: 'worm', goal: 'Find out who is grumbling', after: [['penny', 'Nine more days until what?'], ['zero', 'We should find out which book she took.']] },
    { id: 'dark', need: 'light', at: [20.5, 14], stand: [20, 12], goal: 'Find the shelf with the missing book', see: 'The oldest books are down there, but it is much too dark to read.', ask: 'Who can glow for us?', win: ['zero', 'Stay close to me, everyone.'] },
    { id: 'label', note: 'label', at: [29, 17], goal: 'Look at the empty space on the shelf', after: [['disa', 'A very rare E? Is it an elf? An engine? An enormous sandwich?'], ['penny', 'Owl looks after all the books. Maybe she knows.']] },
    { id: 'owl', fight: 'owl', at: [17, 18], stand: [20, 18], clue: 'record', goal: 'Ask Owl about the missing book', after: [['jack', 'She came with a friend. Who was the friend?'], ['virgil', 'Ahem. We should keep moving.'], ['penny', 'He knows something. Look at his ears!']] },
    { id: 'tea', need: 'song', at: [34, 17.5], stand: [32, 18], puzzle: 'tea', goal: 'Wake the sleepy door', see: 'This door is snoring! We must wake it, but only very softly.', ask: 'Who could hum it awake?', win: ['disa', 'I hummed so quietly that my nose tickled.'], after: [['penny', 'She was here. Look, she dropped a page!']] },
    { id: 'page', note: 'page', at: [40, 17], goal: 'Read the page on the rug', after: [], puzzles: ['what'], end: END },
  ],
  critters: {
    worm: { name: 'Bookworm', flat: true, size: 30, scale: 1, mood: 7, need: 'virgil', side: -1, home: [28, 8], hello: 'Oh, bother! Bother and BOTHER!', hint: 'Bookworm’s candle went out on the very last page. Someone magical could light it again.', solved: 'Virgil lit the candle! Now Bookworm can find out how the story ends.', grump: 'Bookworm slams his book shut!', bye: 'They lived happily ever after! I KNEW it.', then: 'We need to find the shelf with the missing book.' },
    owl: { name: 'Owl', flat: true, size: 32, scale: 1, mood: 9, need: 'jack', side: 1, home: [18, 16], hello: 'HOO is making all that noise?', hint: 'Owl can not see who we are. Her glasses are on top of the tallest shelf, and someone nimble could climb up.', solved: 'Jack climbed up and brought down her glasses!', grump: 'Owl ruffles her feathers and says SHHHH!', bye: 'Ah, that is better. Good evening, Penny.', then: 'Owl says the way down is behind the sleepy door.' },
  },
};
