// The Lantern Thief. Every word of chapter one is here, so the story can be changed without touching the game.
export const CHAPTER = { title: 'Chapter One: The First Note', blurb: 'Someone is stealing the light.<br>Can you find out who?' };

export const INTRO = [
  { title: 'The Lantern Thief', text: ['Deep under the hill, there is a secret place full of lanterns.', 'Every night they glow, and all the critters feel safe.'] },
  { title: 'Last night...', text: ['Last night, the lanterns went out. All of them!', 'Now the critters are grumpy, and nobody knows why.', 'Penny does what any good leader would do. She calls her pack.'] },
];

// Papers and stories that go in the clue book.
export const CLUES = {
  first: { title: 'A note on the floor', text: ['I took the light.', 'Do not look for me.', 'S.'] },
  cat: { title: 'What Doodle Cat saw', text: ['I saw the thief! I chased it down the hall.', 'It was small and round, with soft gray fur. It did not make a sound.', 'Then I stepped on a thorn, and it got away.'] },
  bear: { title: 'What Grumble Bear heard', text: ['My night light is gone. I can not sleep without it.', 'Someone small came in the dark. She was crying.', 'She took my light, but then she tucked in my blanket and said she was sorry.'] },
  last: { title: 'The note under the great lantern', text: ['The big lantern was the last one. Now I have almost enough light.', 'Please do not follow me down. It is darker than you think, and someone here is sleeping.', 'S.', 'P.S. The old wizard will not remember me.'] },
};

export const PUZZLES = {
  levers: { title: 'Three levers', text: ['The lock is open, but there are three levers behind it. A sign says:', '“Pull the one that matches a leaf in spring. The one like a strawberry is a trick. The one like the sky is asleep.”'], options: [
    { say: 'The green lever', ok: true, why: 'Clunk! The gate slides open.' },
    { say: 'The red lever', why: 'SPLAT! Strawberry jam lands on Jack. He does not mind. Read the sign again!' },
    { say: 'The blue lever', why: 'The lever snores. It will not wake up. Read the sign again!' }] },
  door: { title: 'The shy door', text: ['There are words cut into the stone:', '“I am a shy door. Loud songs scare me. Fast songs make me dizzy. Sing me something you would sing to a sleepy puppy.”'], options: [
    { say: 'A quiet lullaby', ok: true, why: 'The door sighs. It begins to hum along.' },
    { say: 'A stomping march', why: 'The door squeaks and shuts even tighter! What kind of song would it like?' },
    { say: 'A speedy dance tune', why: 'The door wobbles. “Too fast! Too fast!” What kind of song would it like?' }] },
  thief: { title: 'What do we know?', text: ['Penny sits down to think. She has four clues now.', 'Which one of these must be true? You can look in your clue book.'], book: true, options: [
    { say: 'The thief is small, and she feels bad about it.', ok: true, why: 'Yes! She cried, and she told the bear she was sorry. That does not sound like a mean thief.' },
    { say: 'The thief is a giant with loud, stompy feet.', why: 'Hmm. Doodle Cat said something different. Check the clue book!' },
    { say: 'The thief wants to sell the light for gold.', why: 'Hmm. None of the clues talk about gold. Check the clue book!' }] },
};

export const ENDING = [
  ['penny', 'If she is sorry, why does she need so much light?'],
  ['jack', 'And who is sleeping down there?'],
  ['sally', 'And how does she know Virgil?'],
  ['virgil', 'It is late. We should all go home.'],
  ['penny', 'Virgil... do you know who S is?'],
  ['virgil', 'I might. It was a very long time ago.'],
];
