// Book Two, chapter two, The Paw Print: Jack is on trial. Facts, opinions, and what a clue really proves.
const CHAPTER = { title: 'Chapter Two: The Paw Print', blurb: 'Everybody says that Jack is the word thief.<br>Penny has to prove that they’re wrong.' };
const INTRO = [
  { title: 'Bad news travels quickly', text: ['By the next morning, everyone under the hill has heard about the paw print. They whisper when Jack walks past.', 'Jack pretends that he doesn’t mind. But his ears are flat, and he hasn’t told a single joke since breakfast.'] },
  { title: 'The Court of Judge Goose', text: ['The courthouse is long and dusty, and it smells of floor polish. Judge Goose has been in charge for thirty years, and she has never once changed her mind.', '“I need you to believe me,” Jack says quietly. “I do,” says Penny. “Now we have to help everyone else believe you, too.”'] },
];
const CLUES = {
  notice: { title: 'The court notice', text: ['JACK THE ROGUE is accused of stealing two hundred and six words, including “do not,” “mushroom,” and the end of a poem.', 'He will be judged at noon. Anybody who wants to defend him must bring EVIDENCE.', 'By order of Judge Goose.'] },
  prickle: { title: 'What Hedgehog saw', text: ['I was asleep under the library steps at eleven o’clock. A scratching noise woke me up. Scritch, scritch, like a pen on paper.', 'I peeked out, and I saw paw prints appearing on the floor, one after another. But there wasn’t any dog! There was only a small, dark puddle, sliding along.'] },
  prints: { title: 'The evidence shelf', text: ['PRINT A was found under Toad’s sign. It has four round toes, and there is a notch in the smallest one. It is as wide as a walnut.', 'PRINT B was made by Jack this morning. It has four round toes, and there is a notch in the smallest one. It is as wide as an apple.', 'Jack got that notch when he was a tiny pup. He tried to pick the lock on a biscuit tin, and the tin won.'] },
  scrap: { title: 'The scrap from Jack’s pocket', text: ['The paper is old and soft, and it has been folded many times. The writing is wobbly, like a puppy’s.', '“Once upon a time there was a little creature made out of ink. Her name was Inkling, and she was braver than anybody knew. One day she set out to find”', 'That is all. It stops right there, in the middle of the sentence.'] },
};
const PUZZLES = {
  facts: { title: 'Fact or opinion?', any: true, text: ['Penny finds a list of what people have been saying. Judge Goose will only listen to FACTS. A fact is something that you can check. An opinion is what somebody thinks or feels.', 'Tap all three facts.'],
    options: [{ say: 'There was ink under Toad’s sign.' }, { say: 'The print has four round toes.' }, { say: 'The words vanished before noon.' }, { say: 'Jack looks sneaky.', no: true, why: 'Can you check whether somebody “looks sneaky”? No. That’s only an opinion, and it isn’t a kind one.' }, { say: 'Rogues are always up to no good.', no: true, why: 'That’s an opinion about a whole group of critters. It doesn’t tell us anything about Jack.' }],
    hint: 'Ask yourself: could I check that?', done: 'Three facts, and not one of them says that Jack did it.' },
  size: { title: 'The two paw prints', book: true, text: ['Jack picks the lock, but he doesn’t open the gate. He is staring at the two paw prints.', 'Look at Print A and Print B again in your clue book. What is strange about them?'], options: [
    { say: 'They have different numbers of toes.', why: 'Count again. How many toes does Print A have? And Print B?' },
    { say: 'They’re the same shape, but not the same size.', ok: true, why: 'Exactly! A walnut is much smaller than an apple. It’s Jack’s paw, but from when it was much, much smaller.' },
    { say: 'Only one of them has a notch.', why: 'Read them again, slowly. Is there a notch in both?' }] },
  defend: { title: 'Penny stands up', book: true, text: ['The whole courtroom goes quiet. Judge Goose looks down her long beak. “Well, young lady? Why should I believe that Jack is innocent?”', 'What is the strongest thing that Penny could say?'], options: [
    { say: '“Because he’s my friend, and he’s nice.”', why: '“That is an OPINION,” says the judge. “A lovely one. But I need something that I can check.”' },
    { say: '“Because the thief’s paw is too small to be his.”', ok: true, why: 'Judge Goose measures the prints. She measures them again. “Goodness,” she says. “For the first time in thirty years, I have changed my mind.”' },
    { say: '“Because it was probably Goat.”', why: '“Do you have any evidence against Goat?” asks the judge. Penny doesn’t. It isn’t fair to blame somebody without a reason.' }] },
  word: { title: 'One word for the record', choice: true, text: ['“The court made a mistake about Jack,” says Judge Goose, “and I would like to fix it. I will write one true word about him in the record book, in ink that never fades.”', 'She holds out her feather pen. Which word does Penny choose?'], options: [
    { say: 'Brave', set: { jack: 'brave' }, why: '“Brave,” writes the judge. Jack looks at the floor. His tail is wagging, but only a little.' },
    { say: 'Funny', set: { jack: 'funny' }, why: '“Funny,” writes the judge. Jack snorts.' },
    { say: 'Kind', set: { jack: 'kind' }, why: '“Kind,” writes the judge. Jack has to blink a few times. There must be dust in here.' }] },
};
const END = [
  ['Judge Goose', 'Case closed! Give that dog a biscuit.'],
  ['jack', 'Thank you, Penny. But there’s something I should have told you. That print really is mine.'],
  ['jack', 'I made it when I was a pup. I stepped in some ink, and I pressed my paw onto the first page of a story. It was a story about her.'],
  ['penny', 'About Inkling? But she’s made up. She isn’t real.'],
  ['jack', 'That’s what I thought, too.'],
  ['virgil', 'Then we must follow the ink. And it leads into the Upside-Down Woods, I’m sorry to say.'],
];
export const T2 = {
  book: 2, CHAPTER, INTRO, CLUES, PUZZLES, key: 'pack-chapter8', allDone: 'Case closed!', friends: 2, outro: 'How can somebody from a story be real?',
  size: [50, 23], start: [5, 8],
  rooms: [[1, 4, 10, 10], [11, 7, 12, 8], [13, 4, 28, 11], [20, 12, 21, 13], [13, 14, 28, 21], [31, 13, 47, 21], [31, 3, 47, 10]],
  doors: [{ id: 'gate', kind: 'lock', box: [29, 17, 30, 18] }, { id: 'seal', kind: 'seal', box: [38, 11, 39, 12] }],
  gems: [[2, 5], [9, 10], [2, 10], [14, 5], [27, 11], [15, 11], [23, 15], [14, 21], [14, 15], [32, 20], [46, 20], [46, 14], [32, 4], [46, 9]],
  look: { grout: '#5e4030', floor: ['#9a6d4c', '#926647', '#a27553', '#8a5f42'], wall: ['#7a4652', '#72414c', '#824c59', '#693a45'], moss: 2, trim: ['#43252c', '#d0a05a'], rock: ['#33202a', '#3b2631'], rug: [35, 4, 9, 5] },
  dim: '#a899a4', bright: '#dccbbb', brightBy: 'seal', dark: { id: 'dark', box: [13, 14, 28, 21] }, friendly: ['cat', 'ember'],
  lamps: [{ id: 'a', at: [2, 7], k: 1, r: 140, on: true }, { id: 'b', at: [32, 15], k: 1, r: 150, on: true }, { id: 'c', at: [45, 18], k: 1, r: 150, on: true }, { id: 'd', at: [33, 8], k: 1, r: 140, on: true }],
  npcs: [{ id: 'goat', at: [35, 9] }, { id: 'toad', at: [45, 9] }],
  decor: [{ kind: 'bench', at: [16, 10] }, { kind: 'bench', at: [26, 5] }, { kind: 'candle', at: [14, 7] }, { kind: 'candle', at: [28, 8] }, { kind: 'shelf', at: [16, 15], v: 1 }, { kind: 'shelf', at: [26, 15], v: 2 }, { kind: 'books', at: [15, 19] }, { kind: 'crate', at: [27, 20] }, { kind: 'bench', at: [35, 17] }, { kind: 'bench', at: [42, 17] }, { kind: 'bench', at: [35, 20] }, { kind: 'bench', at: [42, 20] }, { kind: 'candle', at: [40, 3] }],
  steps: [
    { id: 'notice', note: 'notice', board: true, at: [6, 6], goal: 'Read the court notice', after: [['jack', 'Two hundred and six? I can’t even COUNT to two hundred and six.'], ['penny', 'It says that we need evidence. So let’s go and find some.']] },
    { id: 'prickle', fight: 'prickle', at: [23, 7], stand: [20, 7], clue: 'prickle', goal: 'Talk to the witness', after: [['penny', 'Paw prints, but no dog? And a puddle that moves by itself?'], ['jack', 'A puddle. Oh. Oh no.']] },
    { id: 'dark', need: 'light', at: [20.5, 14], stand: [20, 12], goal: 'Search the evidence room', see: 'All of the evidence is kept down here, but somebody has let the lamp go out.', ask: 'Who can help us to see the truth?', win: ['zero', 'A paladin always brings the truth into the light.'] },
    { id: 'facts', note: 'prints', at: [23, 18], goal: 'Examine the evidence shelf', after: [], puzzles: ['facts'], end: [['zero', 'Those are the facts. Now we have to work out what they mean.']] },
    { id: 'gate', need: 'lock', at: [29, 17.5], stand: [28, 17], puzzle: 'size', goal: 'Open the gate to the courtroom', see: 'The gate is locked, and it’s nearly noon!', ask: 'Who could open it? I know, it’s a bit awkward today.', win: ['jack', 'For the record, I’m only picking this lock because you ASKED me to.'], after: [['penny', 'Jack, how could the thief have the paw that you had when you were a pup?']] },
    { id: 'seal', need: 'magic', at: [38.5, 12], stand: [38, 13], goal: 'Get into the courtroom', see: 'The door has been closed with a magic seal. It says: “Only the wise may enter.”', ask: 'Who is the wisest of us all?', win: ['virgil', 'I am not wise, my dear. I have simply made more mistakes than you have.'] },
    { id: 'goose', fight: 'goose', at: [42, 6], stand: [39, 6], clue: 'scrap', goal: 'Face Judge Goose', after: [['Judge Goose', 'This fell out of Jack’s pocket. Is it evidence, or is it private?'], ['jack', 'It’s private. But... you can read it, Penny. Just don’t laugh.'], ['penny', 'I would never laugh at this. It’s really good.']] },
    { id: 'verdict', talk: true, at: [44, 5], stand: [43, 6], goal: 'Speak up for Jack', before: [['Judge Goose', 'Order! Who will speak for the accused?'], ['penny', 'I will.']], puzzles: ['defend', 'word'], end: END },
  ],
  critters: {
    prickle: { name: 'Hedgehog', flat: true, size: 28, scale: 1, mood: 9, need: 'disa', side: -1, home: [25, 8], hello: 'I didn’t see anything! And if I did, I’m not telling! Please don’t make me go in there!', hint: 'Hedgehog has rolled himself into a tight, prickly ball. Loud noises make it worse. What he needs is something soft and slow to listen to.', solved: 'Disa hummed a lullaby. One by one, the prickles lay down flat, and a small nose poked out.', grump: 'Hedgehog curls up even tighter, and his prickles rattle!', bye: 'You’re not scary at all. All right. I’ll tell you what I REALLY saw.', then: 'The evidence room is down those steps.' },
    goose: { name: 'Judge Goose', flat: true, size: 40, scale: 1, mood: 11, need: 'sally', side: -1, home: [44, 5], hello: 'HONK! Silence! SILENCE in the court! Why won’t anybody be silent?', hint: 'Her little wooden hammer has snapped in half, so nobody can hear her calling for order. She needs somebody who can make one really tremendous THUMP.', solved: 'Sally jumped as high as she could and landed with a BOOM. The whole courtroom fell silent at once.', grump: 'Judge Goose flaps her robe and HONKS!', bye: 'Now THAT is what I call order. Very well. The court will listen.', then: 'It’s time, Penny. Go and speak to the judge.' },
  },
};
