// Book Two, chapter three, The Upside-Down Woods: opposites, sayings, and words that mean two things.
const CHAPTER = { title: 'Chapter Three: The Upside-Down Woods', blurb: 'In these woods, nothing means what it says.<br>Or does it?' };
const INTRO = [
  { title: 'The wrong way up', text: ['The trees in this forest grow with their roots in the air and their leaves on the ground. A flock of birds is walking past.', '“I hate it here,” says Jack. “Everything is exactly as I imagined it.”'] },
  { title: 'Something to be careful about', text: ['“You IMAGINED this place?” asks Penny. Jack looks at his paws. “It was going to be in the story,” he mumbles.', 'Far away, between the upside-down trees, something small and dark slips out of sight.'] },
];
const CLUES = {
  board: { title: 'The sign in the woods', text: ['GOODBYE! YOU ARE NOT WELCOME HERE.', 'In these woods, everybody says the opposite of what they mean. If someone tells you to stop, then go. If someone says that you are ugly, thank them.', 'This part of the sign is the only part that is true.'] },
  fox: { title: 'What Fox said', text: ['I have never seen a creature made of ink. She did NOT run past me this morning.', 'She wasn’t carrying a big bag of words. She looked terribly happy, and she wasn’t crying at all.', 'She certainly didn’t go north, towards the sea. Don’t follow her. She wouldn’t like some company.'] },
  cub: { title: 'What Bear Cub was told', text: ['A small, inky somebody came by, and I asked her why she was sad. She said that she had “a broken heart.” I told her to see a doctor.', 'She said that her friend “dropped her like a hot potato,” a long time ago. That must have hurt!', 'Then she said that she was “at the end of her rope.” But I looked, and she didn’t have any rope.'] },
  dear: { title: 'A letter to Jack', ink: true, text: ['Dear Jack, do you remember me? You gave me a name, and a paw print for a body, and one brave sentence. Then you closed the book.', 'It’s strange to live in half a story. I’ve been about to find something for six whole years, and I don’t even know what it is.', 'So I’m going to finish it without you. I’m taking the words across the Paper Sea, to the place where you left me. Inkling.'] },
};
const PUZZLES = {
  handles: { title: 'Three handles', book: true, text: ['The gate has three handles, and there’s a new sign: “PULL THE BIGGEST HANDLE. MAKE SURE THAT IT IS DRY, AND AS COLD AS ICE.”', 'Remember what the first sign said about these woods. Which handle should Jack pull?'], options: [
    { say: 'The enormous one, covered in frost', why: 'CLONK. A bucket of leaves falls on Jack’s head. That’s exactly what the sign said to do, so it’s exactly wrong!' },
    { say: 'The tiny one, warm and dripping wet', ok: true, why: 'Click! Tiny is the opposite of biggest, wet is the opposite of dry, and warm is the opposite of cold.' },
    { say: 'The tiny one, dry and freezing cold', why: 'SPLOOSH. Jack is soaked. Tiny is right, but what about the other two words? They have to be opposites as well.' }] },
  fox: { title: 'What did Fox really mean?', book: true, text: ['Fox grins and swishes his tail.', 'Turn everything around. What REALLY happened this morning?'], options: [
    { say: 'Inkling ran south, laughing, with an empty bag.', why: 'That’s what you would get if you believed him. But Fox says the opposite of everything!' },
    { say: 'Inkling ran north, crying, with a bag full of words.', ok: true, why: 'Yes! She did run past, she was sad, and she went north to the sea. And she WOULD like some company.' },
    { say: 'Nobody ran past at all.', why: 'Fox said that she did NOT run past. So what is the opposite of that?' }] },
  sayings: { title: 'Helping Bear Cub', book: true, text: ['“Why do critters say things that they don’t mean?” sighs Bear Cub. Penny explains that some sayings are like little pictures made out of words.', 'Inkling said that her friend “dropped her like a hot potato.” What did she mean?'], options: [
    { say: 'Her friend suddenly gave up on her.', ok: true, why: 'That’s right. If you were holding a hot potato, you’d let go of it as fast as you could. Jack goes very quiet.' },
    { say: 'Her friend threw a potato at her.', why: 'That’s what Bear Cub thought, too! But there wasn’t any real potato. What would you do if you picked up a hot one?' },
    { say: 'Her friend made her some dinner.', why: 'It does sound tasty. But she was sad when she said it. Think about how quickly you’d let go of a hot potato.' }] },
  twice: { title: 'The brambles want a word', text: ['The brambles rustle. “We’ll let you through if you can find our word,” they whisper. “It’s one word, but it means two different things.”', '“A tree wears it all year round. A dog makes it when somebody knocks at the door. What is it?”'], options: [
    { say: 'Leaf', why: 'A tree has leaves, but it can lose them in the winter. And what sort of dog says “leaf”?' },
    { say: 'Howl', why: 'Disa would agree with you! But can a tree wear a howl?' },
    { say: 'Bark', ok: true, why: 'BARK! It’s the skin of a tree, and it’s the sound that a dog makes. All five dogs join in, just to be sure.' }] },
  gift: { title: 'A word to keep', choice: true, text: ['Fox trots out of the trees with something shiny in his mouth. “This isn’t a present, and I’m not giving it to you,” he says kindly.', 'It’s a jar with three words inside it, glowing like fireflies. “You mustn’t take one. It will never be useful.” Which word will Penny keep?'], options: [
    { say: 'Suddenly', set: { word: 'Suddenly' }, why: '“Suddenly” zips into her pocket. It feels fizzy, as if something is just about to happen.' },
    { say: 'Luckily', set: { word: 'Luckily' }, why: '“Luckily” floats into her pocket. It feels warm and round, like a coin that somebody has been holding.' },
    { say: 'Somehow', set: { word: 'Somehow' }, why: '“Somehow” drifts into her pocket. It feels like a door that isn’t quite closed.' }] },
};
const END = [
  ['zero', 'Six years is a very long time to be left in the middle of a sentence.'],
  ['jack', 'I didn’t know! I thought it was just a silly story. I thought that nobody would ever miss it.'],
  ['sally', 'Why did you stop writing it?'],
  ['jack', 'I’d rather not say.'],
  ['penny', 'You don’t have to tell us until you’re ready. But we do have to find her, Jack.'],
  ['virgil', 'The Paper Sea. I do hope that somebody remembered to bring a boat.'],
];
export const T3 = {
  book: 2, CHAPTER, INTRO, CLUES, PUZZLES, key: 'pack-chapter9', allDone: 'Off to the sea!', friends: 2, outro: 'What was Inkling about to find?',
  size: [50, 20], start: [5, 14],
  rooms: [[1, 11, 10, 17], [13, 10, 28, 17], [15, 2, 33, 7], [36, 2, 48, 12]],
  doors: [{ id: 'gate', kind: 'lock', box: [11, 13, 12, 14] }, { id: 'log', kind: 'log', box: [20, 8, 21, 9] }, { id: 'brambles', kind: 'vines', box: [34, 4, 35, 5] }],
  gems: [[2, 12], [2, 17], [9, 16], [14, 11], [14, 17], [27, 17], [27, 11], [16, 3], [16, 7], [32, 7], [31, 2], [37, 11], [47, 3], [47, 12]],
  look: { grout: '#4f7a58', floor: ['#7fae72', '#78a66c', '#86b679', '#709d65'], wall: ['#2f6b4f', '#2a6348', '#357556', '#255a41'], moss: .8, trim: ['#1d4433', '#74b57e'], rock: ['#1c3b30', '#234838'], hedge: true, void: '#142b24' },
  dim: '#a0a5b4', bright: '#dbe0c4', brightBy: 'cub', friendly: ['cat', 'ember'], lamps: [], npcs: [],
  decor: [{ kind: 'uptree', at: [3, 14] }, { kind: 'uptree', at: [8, 12] }, { kind: 'uptree', at: [16, 13] }, { kind: 'uptree', at: [26, 15] }, { kind: 'shroom', at: [15, 16], k: 1, color: 'gold' }, { kind: 'shroom', at: [25, 11], k: 1, color: 'pink' }, { kind: 'uptree', at: [17, 5] }, { kind: 'uptree', at: [32, 4] }, { kind: 'shroom', at: [23, 7], k: 1, color: 'blue' }, { kind: 'uptree', at: [38, 8] }, { kind: 'uptree', at: [46, 6] }, { kind: 'blot', at: [41, 5] }, { kind: 'blot', at: [40, 10] }, { kind: 'shroom', at: [45, 11], k: 1, color: 'pink' }],
  steps: [
    { id: 'board', note: 'board', board: true, at: [5, 13], goal: 'Read the rude sign', after: [['sally', 'Penny, you smell AWFUL.'], ['penny', 'Thank you, Sally. That’s very sweet of you.']] },
    { id: 'gate', need: 'lock', at: [11, 13.5], stand: [10, 13], puzzle: 'handles', goal: 'Open the backwards gate', see: 'There’s no keyhole. There are only three handles, and they all look like a trick.', ask: 'Who is good with tricks?', win: ['jack', 'Of course I knew. I invented this gate when I was four months old.'] },
    { id: 'fox', fight: 'fox', at: [23, 14], stand: [20, 14], clue: 'fox', goal: 'Say goodbye to Fox (that means hello)', after: [['penny', 'We just have to turn it all around.']], puzzles: ['fox'] },
    { id: 'log', need: 'smash', at: [20.5, 9], stand: [20, 10], goal: 'Go north', see: 'A giant log has fallen across the path.', ask: 'Who could turn it into firewood?', win: ['sally', 'YLLAS HSAMS! That’s “Sally smash” backwards.'] },
    { id: 'cub', fight: 'cub', at: [29, 4], stand: [26, 4], clue: 'cub', goal: 'See who is hiding under the leaves', after: [['zero', 'I don’t think she was talking about a real rope.']], puzzles: ['sayings'] },
    { id: 'brambles', need: 'magic', at: [34, 4.5], stand: [33, 4], puzzle: 'twice', goal: 'Speak to the whispering brambles', see: 'Those thorns are as long as my fingers. And I think that they’re whispering.', ask: 'Who can talk to magical things?', win: ['virgil', 'Always be polite to a bramble. They hold on to things.'] },
    { id: 'dear', note: 'dear', at: [43, 8], goal: 'Look at the blank page in the clearing', before: [['jack', 'It’s another empty page.'], ['penny', 'I don’t think it’s empty. {dragon}, could you help us?']], after: [], puzzles: ['gift'], end: END },
  ],
  critters: {
    fox: { name: 'Fox', flat: true, size: 36, scale: 1, mood: 9, need: 'disa', side: -1, home: [25, 12], hello: 'Goodbye! How horrible to see you! Please leave, and never tell me your names!', hint: 'Fox says, “I’m feeling wonderful today. Whatever you do, DON’T play me any music. I would absolutely hate that.” Remember where we are!', solved: 'Disa played her jolliest tune. “That was dreadful,” said Fox, dancing in a circle. “Never play it again!” So she did.', grump: 'Fox smiles sweetly, which must mean that he is furious!', bye: 'I’ve had a terrible time. You’re the worst friends I’ve ever met.', then: 'Inkling went north. That log is in the way!' },
    cub: { name: 'Bear Cub', flat: true, size: 34, scale: 1, mood: 10, need: 'zero', side: -1, home: [31, 6], hello: 'Get down! Hide! Mama says that it’s going to rain CATS AND DOGS!', hint: 'Bear Cub believes every single word that he hears. He is waiting for a cat to fall on his head. He would feel much safer underneath a good, strong shield.', solved: 'Zero held his shield above them both. “It only means that it’s going to rain a lot,” he explained. “Oh,” said Bear Cub.', grump: 'Bear Cub dives under the leaves and wails!', bye: 'So nobody is going to fall out of the sky? That’s a weight off my mind. Wait. What weight?', then: 'I can hear whispering. I think it’s coming from those brambles.' },
  },
};
