// Chapter six, The Dark at the Bottom: Smudge, the egg, and Penny's choice.
const CHAPTER = { title: 'Chapter Six: The Dark at the Bottom', blurb: 'Smudge is down there in the dark.<br>And the egg is starting to crack!' };
const INTRO = [
  { title: 'The last stairs', text: ['There are no lanterns on these stairs, no mushrooms, and no crystals. Penny counts one hundred and twelve steps before her foot finds the floor.', 'Virgil is carrying his old letter very carefully, between his teeth.'] },
  { title: 'The bottom of everything', text: ['It’s so dark that Penny can’t see her own hands. But she can feel five warm, furry shoulders pressed against her knees.', '“Is everybody ready?” she whispers. Five tails thump against the floor.'] },
];
const CLUES = {
  warning: { title: 'The last warning', text: ['If you’re reading this, then you didn’t listen to any of my other notes. You must be either very brave or very stubborn.', 'Please turn around. I promise that I’ll give back every single light, as soon as it’s safe.', 'I know what it’s like to be left alone in the cold. I won’t let that happen to somebody who hasn’t even been born yet.', 'S.'] },
  beetle: { title: 'What Beetle has seen', text: ['She found the egg on the coldest night of the year, all by itself, with frost on its shell.', 'She built a nest and put every lantern around it: the great lantern, the bear’s night light, and the big one from the market.', 'She hasn’t slept for days. Whenever the lights begin to fade, she wraps her own tail around the egg.'] },
  smudge: { title: 'What Smudge said', text: ['I thought you’d forgotten me, Virgil. I was so sure of it that I stopped hoping.', 'And all that time, there was a letter. You were stuck in bed with a broken leg, worrying about ME.', 'I’m sorry that I took the lights. I was too scared to ask anybody for help. I’d forgotten that you’re allowed to ask.'] },
};
const PUZZLES = {
  song: { title: 'A song for two', order: true, book: true, text: ['Disa starts the tune, and the door hums along. It wants to hear the first verse of the old song, with every line in the right place.', 'Can you remember how it goes? Tap the lines in order. The words are in your clue book.'],
    options: [{ say: 'Two little friends with a lantern to share,' }, { say: 'Down to the caves we go.' }, { say: 'You bring the biscuits, and I’ll bring the light,' }, { say: 'Follow the glow below.' }], hint: 'The humming goes sour. That line doesn’t come next! It’s with the clues from Chapter Four.', done: 'From the other side of the door, a small voice joins in. Then it stops, as if it can’t believe its ears.' },
  share: { title: 'It’s your choice, Penny', choice: true, text: ['The egg is cracking, but it’s getting colder, too. If it loses its light now, it may never hatch. But all the critters are still waiting in the dark.', 'Everyone turns to look at Penny. She is the leader of the pack. What should they do?'], options: [
    { say: 'Give the lights back now, and keep the egg warm ourselves.', why: 'Penny takes a deep breath. She knows exactly what to do.', tale: { title: 'The warmest pile in the world', text: ['Jack and Sally carry the lanterns up the stairs, one by one. With every trip, the nest gets darker.', 'Then Zero curls up around the egg. Disa squeezes in beside him, and Virgil, and Doodle Cat, and Smudge. Penny spreads her arms over all of them.', 'It turns out that a pile of good friends is much warmer than any lantern.'] } },
    { say: 'Keep the lights here until it hatches, and ask everyone to wait.', why: 'Penny takes a deep breath. She knows exactly what to do.', tale: { title: 'One more night', text: ['Penny writes a letter, and Little Bat flies it to every corner of the caves. “Somebody very small needs your light for one more night,” it says. “Will you share it?”', 'The answers come back before the ink is dry. Bear says yes. Snail says yes, slowly. Toad sends another blanket.', 'Nobody minds the dark so much, once they know the reason for it.'] } },
    { say: 'Carry the egg up to the market, where everyone can help.', why: 'Penny takes a deep breath. She knows exactly what to do.', tale: { title: 'The slowest parade ever', text: ['Sally carries the egg on her back, and she has never been so careful in her life. Smudge walks beside her, all the way up the stairs.', 'The whole market comes out to meet them. Snail brings hot soup. Unicorn ties a ribbon around the nest. Bear offers the softest part of his tummy for a pillow.', '“You should have asked us,” Toad tells Smudge kindly. “I know,” she says. “Next time, I will.”'] } }] },
};
const HATCH = [
  { title: 'Tap. Tap. CRACK!', text: ['A tiny nose pokes out, and then two round eyes, and then a pair of crumpled wings. It’s a dragon, no bigger than a teacup!', 'It looks at Smudge. It looks at Virgil. Then it wrinkles up its nose, and... ACHOO!', 'Golden sparks fly everywhere. They race through the den and the caves, the library and the market, and every lantern under the hill bursts into light.'] },
];
const END = [
  ['Smudge', 'It’s a lantern dragon! It doesn’t eat light at all. It MAKES light.'],
  ['sally', 'So it does not eat dogs? Good. Just checking.'],
  ['zero', 'I’ll stay beside the little one tonight and keep watch. Nobody should have to be alone in the dark.'],
  ['virgil', 'Smudge, I’m a little bit late. Do you still know the second verse?'],
  ['Smudge', 'I know every word. But I’ve been waiting to sing it with you.'],
  ['disa', 'I’m not crying. YOU’RE crying.'],
  ['penny', 'Come on, pack. Let’s all sing it together.'],
];
export const SIX = {
  CHAPTER, INTRO, CLUES, PUZZLES, HATCH, key: 'pack-chapter6', allDone: 'The lights are back!', friends: 3, theEnd: true, outro: 'The lanterns are glowing, and two old friends are singing.<br>You solved the mystery of the Lantern Thief!',
  size: [57, 23], start: [6, 13],
  rooms: [[1, 9, 9, 16], [10, 12, 11, 13], [12, 8, 28, 18], [31, 8, 37, 17], [40, 6, 55, 19]],
  doors: [{ id: 'rocks', kind: 'rocks', box: [29, 12, 30, 13] }, { id: 'song', kind: 'song', box: [38, 12, 39, 13] }],
  gems: [[2, 10], [2, 15], [9, 16], [14, 9], [19, 18], [27, 9], [27, 17], [32, 9], [36, 16], [32, 16], [41, 7], [41, 18], [47, 18], [55, 18]],
  look: { grout: '#383350', floor: ['#5f5a7c', '#595475', '#666184', '#534e6e'], wall: ['#3d3760', '#383258', '#443d69', '#332d51'], moss: 2, trim: ['#231d3d', '#6e63a6'], rock: ['#1a1530', '#221c3b'], rug: [50, 11, 5, 4] },
  dim: '#4d4778', bright: '#efe2cf', brightBy: 'hatch', dark: { id: 'dark', box: [12, 8, 28, 18] }, friendly: ['cat'],
  lamps: [{ id: 'l1', at: [49, 8], k: 2, r: 190, on: true }, { id: 'l2', at: [54, 9], k: 1, r: 120, on: true }, { id: 'l3', at: [54, 15], k: 1, r: 120, on: true }, { id: 'l4', at: [50, 17], k: 1, r: 120, on: true }],
  npcs: [{ id: 'egg', at: [52, 12.3], up: 9, gone: 'hatch' }, { id: 'dragon', at: [52, 12.3], up: 9, from: 'hatch' }],
  decor: [{ kind: 'crystal', at: [2, 12], k: 1, color: 'blue' }, { kind: 'crystal', at: [14, 17], k: 2, color: 'pink' }, { kind: 'crystal', at: [27, 11], k: 1, color: 'blue' }, { kind: 'crystal', at: [18, 9], k: 2, color: 'blue' }, { kind: 'crystal', at: [32, 14], k: 1, color: 'pink' }, { kind: 'crystal', at: [36, 9], k: 2, color: 'gold' }, { kind: 'crystal', at: [41, 9], k: 1, color: 'blue' }, { kind: 'crystal', at: [43, 19], k: 2, color: 'pink' }, { kind: 'nest', at: [52, 12] }],
  steps: [
    { id: 'warning', note: 'warning', at: [8, 10], goal: 'Read the last warning', after: [['jack', 'Are we brave, or are we stubborn?'], ['penny', 'I think that we’re both.']] },
    { id: 'dark', need: 'light', at: [12, 12.5], stand: [11, 12], goal: 'Walk into the dark', see: 'This is the darkest place of all. I don’t want to go in without a friend.', ask: 'Who promised to keep us all safe?', win: ['zero', 'I’m not afraid of the dark. The dark should be afraid of ME.'] },
    { id: 'shadow', fight: 'shadow', at: [24, 13], stand: [21, 13], clue: 'beetle', goal: 'Face the terrible shadow', after: [['sally', 'She gave it her own TAIL? That’s the nicest thief I’ve ever heard of.'], ['virgil', 'That sounds exactly like Smudge.']] },
    { id: 'rocks', need: 'smash', at: [29, 12.5], stand: [28, 13], goal: 'Clear the way to Smudge', see: 'She has piled up stones, so that nobody can follow her.', ask: 'Who can break through?', win: ['sally', 'SALLY SMASH! ...Sorry, Smudge!'] },
    { id: 'song', need: 'song', at: [39, 12.5], stand: [37, 12], puzzle: 'song', goal: 'Sing at the last door', see: 'There’s light under this door. She’s in there. We mustn’t frighten her.', ask: 'Who could sing her a song that she knows?', win: ['disa', 'Did you hear that? She was singing with us!'] },
    { id: 'smudge', fight: 'smudge', at: [48, 13], stand: [45, 13], clue: 'smudge', goal: 'Meet Smudge at last', after: [['zero', 'You’re not alone anymore. That’s a paladin promise.'], ['jack', 'Um, everybody? The egg is wobbling!']] },
    { id: 'hatch', note: null, choice: 'share', talk: true, at: [52, 12], stand: [51, 13], goal: 'Hurry to the nest', before: [['Smudge', 'It’s hatching! But the lights are fading. They’ve been burning for too long.']], after: [], end: END },
  ],
  critters: {
    shadow: { name: 'The Shadow', flat: true, size: 60, scale: 1, mood: 8, need: 'jack', side: -1, home: [26, 15], hello: 'I AM THE TERRIBLE SHADOW! TURN BACK!', hint: 'That shadow is enormous, but its voice is awfully squeaky. Someone sneaky could creep around behind it and look.', solved: 'It’s only a tiny beetle, standing in front of a lamp! Jack turned the lamp around.', grump: 'The Shadow waves its enormous arms!', bye: 'Oh. Um. Hello. I’m Beetle. I was supposed to be scary.', then: 'Beetle says that Smudge is just past those stones.' },
    smudge: { name: 'Smudge', flat: true, size: 30, scale: 1, mood: 10, need: 'virgil', side: -1, home: [49, 15], hello: 'Stay back! You’ll wake it up! Please, just leave us alone!', hint: 'Smudge is worn out and frightened. She doesn’t trust anybody. But maybe there is one old friend that she’d listen to.', solved: 'Virgil laid the old letter at her feet. “I came back,” he said. “I’m sorry it took me so long.”', grump: 'Smudge stands in front of the nest and squeaks as loudly as she can!', bye: 'Virgil? Is it really you? You got so OLD!', then: 'Quick! Something is happening to the egg!' },
  },
};
