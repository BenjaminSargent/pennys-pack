// Chapter two, The Mushroom Market: three critters saw the thief, and one of them is fibbing.
export const CHAPTER = { title: 'Chapter Two: The Mushroom Market', blurb: 'Three critters saw the thief.<br>One of them is fibbing!' };

export const INTRO = [
  { title: 'The long way down', text: ['The pack follows a winding stair, down and down. The air begins to smell like soup and wet leaves.', 'Doodle Cat trots along behind them, not hissing at all.'] },
  { title: 'The Mushroom Market', text: ['At the bottom is a market where critters sell soup, ribbons and all kinds of useful things.', 'It should be the brightest, noisiest place under the hill. But tonight it is dark, and nobody is saying a word.'] },
];

export const CLUES = {
  notice: { title: 'The notice board', text: ['MARKET CLOSED!', 'Last night, somebody took our market light. It was hanging right here at supper time. By breakfast, it was gone.', 'Three of us were here after dark: Snail, who sells soup. Unicorn, who sells ribbons. Toad, who sells useful things.'] },
  snail: { title: 'What Snail saw', text: ['I am slow, so I notice things.', 'When the clock rang nine, a small gray critter crept past my soup. She went straight to Toad’s shop. The lamp in his window was on, and his door was open.', 'When she came out, she was carrying a big, soft bag.'] },
  unicorn: { title: 'What Unicorn saw', text: ['I stayed late to untangle my ribbons. It was a little after nine.', 'I saw Toad standing in his doorway. He was waving goodbye to someone small, and he looked sad.', 'It was a very quiet night. Nothing flew by, not even a moth.'] },
  toad: { title: 'What Toad said', text: ['It was a giant bat with red wings! I saw it swoop over the market just after nine, and it snatched the light!', 'I never saw any small gray critter. My shop was shut all night.', 'Besides, I was at home in bed by eight o’clock, fast asleep.'] },
  receipt: { title: 'Toad’s secret paper', text: ['SOLD, last night, just after nine o’clock:', 'One wool blanket. One hot water bottle. One very small pillow.', 'PAID WITH: one old library card.', 'I promised not to tell. Poor thing, she was shivering.'] },
  truth: { title: 'What really happened', text: ['I am sorry I fibbed. There was no bat.', 'She came to my shop, shivering. She wanted warm things, but not for herself. “They are for somebody very small,” she told me.', 'I asked her to give back the market light. She said, “I will, as soon as it is safe.” Then she begged me to keep her secret.'] },
  card: { title: 'The old library card', text: ['THE LIBRARY BELOW. This card belongs to S...', 'The rest of the name is hidden under a gray paw print, where the ink got smudged.', 'On the back, someone has written a list: “Things to find out. How warm? How long? What does it eat?”'] },
};

export const PUZZLES = {
  who: { title: 'Somebody is fibbing', text: ['Two of the stories fit together, like pieces of a puzzle. One does not.', 'Who is fibbing? You can look in your clue book.'], book: true, options: [
    { say: 'Snail', why: 'Hmm. Snail saw someone small at Toad’s shop. Does another story fit with his? Check the clue book!' },
    { say: 'Unicorn', why: 'Hmm. Unicorn saw Toad wave to someone small. Does another story fit with hers? Check the clue book!' },
    { say: 'Toad', ok: true, why: 'That is what Penny thinks, too. But a good detective needs a reason!' }] },
  how: { title: 'How do you know?', text: ['Read Toad’s story again. Which part can not be true?'], book: true, options: [
    { say: 'He was asleep at eight, but he saw a bat after nine.', ok: true, why: 'Exactly! Nobody can see a bat while they are asleep. And how did Toad know the critter was gray? Nobody told him!' },
    { say: 'He sells useful things at the market.', why: 'That part is true. It is on the notice board. Look for two things that can not both happen!' },
    { say: 'Somebody took the market light.', why: 'That part is true. The light is gone. Look for two things that can not both happen!' }] },
  drawers: { title: 'Three drawers', text: ['Jack slips inside without a sound. He finds three drawers, and a note that Toad wrote to himself:', '“Do not forget! The secret paper is NOT near anything that ticks. It is NOT near anything I might eat by mistake.”'], options: [
    { say: 'The drawer under the clock', why: 'Tick, tock, BONG! Jack jumps a mile. Read the note again!' },
    { say: 'The drawer beside the cheese', why: 'Jack finds crackers. He eats one. Yum, but it is not proof. Read the note again!' },
    { say: 'The drawer behind the broom', ok: true, why: 'Rustle, rustle... Here it is!' }] },
  why: { title: 'What is S doing?', text: ['Think about what she bought from Toad. Think about her list.', 'Why does S need all these things?'], book: true, options: [
    { say: 'She is taking care of something small.', ok: true, why: 'Yes! A tiny pillow, a warm blanket, and “What does it eat?” Somebody needs her.' },
    { say: 'She is opening a shop of her own.', why: 'Hmm. She paid for just one of each thing. Who are they for? Check the clue book!' },
    { say: 'She is getting ready for a long nap.', why: 'Hmm. She told Toad the warm things were not for herself. Check the clue book!' }] },
};

export const ENDING = [
  ['sally', 'What DOES it eat? I hope it is not dogs.'],
  ['jack', 'The ink is so smudged that I can not read her name.'],
  ['virgil', 'Smudged...'],
  ['penny', 'Virgil? Your tail is shaking.'],
  ['virgil', 'I have a library card just like this one. We got them on the very same day.'],
  ['penny', 'Wait. Who is WE?'],
];
