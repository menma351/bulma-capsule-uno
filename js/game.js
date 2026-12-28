// Lógica principal del juego (JavaScript modular)
const teams = {
  azul: {
    name: 'DBZ',
    characters: ['Bulma', 'Milk', 'Videl', 'Android 18'],
    images: {
      'Bulma': 'images/bulma1.jpg',
      'Android 18': 'images/android18.jpg',
      'Milk': 'images/chichi.jpg',
      'Videl': 'images/videl.jpg'
    }
  },
  rojo: {
    name: 'MHA',
    characters: ['Ochaco Uraraka', 'Momo Yaoyorozu', 'Tsuyu Asui', 'Mina Ashido']
  },
  amarillo: {
    name: 'Dragon Ball',
    characters: ['Goku', 'Vegeta', 'Gohan', 'Piccolo']
  },
  negro: {
    name: 'Vore Special',
    characters: ['Vorella', 'Predadora', 'Glotona', 'Capsule']
  }
};

const colors = ['azul', 'rojo', 'amarillo', 'negro'];
const numbers = [0,1,2,3,4,5,6,7,8,9];
const specials = [
  {name: '+2', type: 'plus2'},
  {name: '+4', type: 'plus4'},
  {name: 'Reverse', type: 'reverse'},
  {name: 'Skip', type: 'skip'},
  {name: 'Wild', type: 'wild'},
  {name: 'Vore', type: 'vore'},
  {name: 'Digestión', type: 'digestion'},
  {name: 'Comer', type: 'comer'},
  {name: 'Soft Vore', type: 'softvore'},
  {name: 'Escape', type: 'escape'},
  {name: 'Bulma Time', type: 'bulmatime'}
];

let deck = [], discard = [], playerHand = [], aiHand = [], currentColor = 'azul', turn = 'player';
let playerTeam = 'dbz';

function getRandomCharacter(color) {
  const chars = teams[color]?.characters || ['???'];
  return chars[Math.floor(Math.random() * chars.length)];
}

function getCharacterImage(color, character) {
  if (color === 'azul' && teams.azul.images[character]) {
    return teams.azul.images[character];
  }
  return null;
}

function createDeck() {
  deck = [];
  colors.forEach(color => {
    numbers.forEach(n => {
      const char = getRandomCharacter(color);
      const img = getCharacterImage(color, char);
      deck.push({color, value: n, name: n.toString(), character: char, image: img});
      if (n !== 0) deck.push({color, value: n, name: n.toString(), character: char, image: img});
    });
    specials.slice(0,5).forEach(s => {
      const char = getRandomCharacter(color);
      const img = getCharacterImage(color, char);
      deck.push({color, value: s.type, name: s.name, special: true, character: char, image: img});
    });
  });
  for (let i=0; i<4; i++) {
    const char = getRandomCharacter('negro');
    deck.push({color: 'negro', value: 'vore', name: 'Vore', special: true, character: char});
    deck.push({color: 'negro', value: 'digestion', name: 'Digestión', special: true, character: char});
    deck.push({color: 'negro', value: 'comer', name: 'Comer', special: true, character: char});
  }
  shuffle(deck);
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
}

function isValid(card) {
  const top = discard[discard.length-1];
  if (card.special && (card.value === 'wild' || card.value === 'plus4')) return true;
  return card.color === currentColor || card.value === top.value || card.color === 'negro';
}

// Exportar funciones globales para el HTML
window.game = {
  teams, createDeck, isValid, shuffle,
  get deck() { return deck; },
  set deck(v) { deck = v; },
  get discard() { return discard; },
  set discard(v) { discard = v; },
  get playerHand() { return playerHand; },
  set playerHand(v) { playerHand = v; },
  get aiHand() { return aiHand; },
  set aiHand(v) { aiHand = v; },
  get currentColor() { return currentColor; },
  set currentColor(v) { currentColor = v; },
  get turn() { return turn; },
  set turn(v) { turn = v; },
  get playerTeam() { return playerTeam; },
  set playerTeam(v) { playerTeam = v; }
};
