// Controlador principal (conecta HTML + lógica + animaciones)
function requestFullscreen() {
  const el = document.documentElement;
  if (el.requestFullscreen) el.requestFullscreen();
  else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
}

function selectTeam(team) {
  window.game.playerTeam = team;
  document.getElementById('teamSelect').style.display = 'none';
  document.getElementById('gameArea').style.display = 'flex';
  requestFullscreen();
  newGame();
}

function newGame() {
  const g = window.game;
  g.createDeck();
  g.playerHand = g.deck.splice(0,7);
  g.aiHand = g.deck.splice(0,7);
  g.discard = [g.deck.pop()];
  g.currentColor = g.discard[0].color || 'azul';
  g.turn = 'player';
  const teamName = g.playerTeam === 'dbz' ? 'DBZ (Azul)' : 'MHA (Rojo)';
  document.getElementById('playerTeam').textContent = `(Equipo ${teamName})`;
  log(`¡Nueva partida! Equipo ${teamName}. Tu turno.`);
  render();
}

function playCard(hand, index, isPlayer) {
  const g = window.game;
  const card = hand[index];
  if (!g.isValid(card) && isPlayer) {
    log('Esa carta no se puede jugar ahora');
    return;
  }
  const handDiv = document.getElementById('playerHand');
  const cardEl = handDiv.children[index];
  if (isPlayer && cardEl) {
    window.animations.animatePlay(cardEl, () => finishPlay(hand, index, isPlayer, card));
  } else {
    finishPlay(hand, index, isPlayer, card);
  }
}

function finishPlay(hand, index, isPlayer, card) {
  const g = window.game;
  hand.splice(index, 1);
  g.discard.push(card);
  if (card.color !== 'negro') g.currentColor = card.color;
  applyEffect(card, isPlayer);
  if (hand.length === 0) {
    log(isPlayer ? '¡Ganaste la partida!' : 'La IA ganó');
    return;
  }
  if (hand.length === 1) log(isPlayer ? '¡Última Cápsula!' : 'IA tiene 1 carta');
  g.turn = g.turn === 'player' ? 'ai' : 'player';
  render();
  if (g.turn === 'ai') setTimeout(aiTurn, 700);
}

function applyEffect(card, isPlayer) {
  const g = window.game;
  const targetHand = isPlayer ? g.aiHand : g.playerHand;
  const char = card.character || '';
  const topCard = document.getElementById('topCard');
  if (card.special) topCard.classList.add('special-effect');
  setTimeout(() => topCard.classList.remove('special-effect'), 600);

  switch(card.value) {
    case 'plus2':
      draw(targetHand, 2);
      log(`+2 aplicado (${char})`);
      break;
    case 'plus4':
      draw(targetHand, 4);
      g.currentColor = 'azul';
      log('+4 — color cambiado a Azul');
      break;
    case 'skip':
      g.turn = g.turn === 'player' ? 'ai' : 'player';
      log(`Skip (${char})`);
      break;
    case 'vore':
      draw(targetHand, 3);
      log(`Vore! ${char} actúa. Roba 3`);
      break;
    case 'digestion':
      draw(targetHand, 4);
      log(`Digestión! ${char}. Roba 4`);
      break;
    case 'comer':
      draw(targetHand, 5);
      log(`Comer! ${char}. Roba 5`);
      break;
    case 'bulmatime':
      log('Bulma Time! ¡Bulma!');
      break;
  }
}

function draw(hand, n=1) {
  const g = window.game;
  for(let i=0; i<n; i++) {
    if (g.deck.length === 0) {
      const top = g.discard.pop();
      g.deck = [...g.discard];
      g.shuffle(g.deck);
      g.discard = [top];
    }
    if (g.deck.length) hand.push(g.deck.pop());
  }
}

function drawCard() {
  const g = window.game;
  if (g.turn !== 'player') return;
  draw(g.playerHand, 1);
  log('Robaste una carta');
  g.turn = 'ai';
  render();
  setTimeout(() => {
    window.animations.animateDraw(document.getElementById('playerHand'));
    setTimeout(aiTurn, 500);
  }, 50);
}

function aiTurn() {
  const g = window.game;
  let played = false;
  const priorities = ['comer','digestion','vore','plus4','plus2','skip'];
  for (let p of priorities) {
    for (let i=0; i<g.aiHand.length; i++) {
      if (g.aiHand[i].value === p && g.isValid(g.aiHand[i])) {
        playCard(g.aiHand, i, false);
        played = true;
        break;
      }
    }
    if (played) break;
  }
  if (!played) {
    for (let i=0; i<g.aiHand.length; i++) {
      if (g.isValid(g.aiHand[i])) {
        playCard(g.aiHand, i, false);
        played = true;
        break;
      }
    }
  }
  if (!played) {
    draw(g.aiHand, 1);
    log('IA roba una carta');
    g.turn = 'player';
    render();
  }
}

function render() {
  const g = window.game;
  const handDiv = document.getElementById('playerHand');
  handDiv.innerHTML = '';
  g.playerHand.forEach((c, i) => {
    const div = document.createElement('div');
    div.className = `card color-${c.color}`;
    let content = `<div style="flex:1; display:flex; flex-direction:column; justify-content:center; width:100%;">`;
    if (c.image) {
      content += `<img src="${c.image}" alt="${c.character}" onerror="this.style.display='none'">`;
    }
    content += `<div>${c.name}</div><small style="font-size:0.65rem; opacity:0.9">${c.character || c.color}</small></div>`;
    div.innerHTML = content;
    div.onclick = () => { if (g.turn==='player') playCard(g.playerHand, i, true); };
    handDiv.appendChild(div);
  });

  const top = g.discard[g.discard.length-1];
  const topCard = document.getElementById('topCard');
  topCard.className = `top-card color-${top.color || g.currentColor}`;
  let topContent = '';
  if (top.image) {
    topContent += `<img src="${top.image}" alt="${top.character}" onerror="this.style.display='none'">`;
  }
  topContent += `<div>${top.name}</div><small>${top.character || top.color}</small>`;
  topCard.innerHTML = topContent;

  document.getElementById('colorInfo').textContent = `Color actual: ${g.currentColor.toUpperCase()} (${g.teams[g.currentColor]?.name || ''})`;
  document.getElementById('status').textContent = `Turno: ${g.turn === 'player' ? 'TÚ' : 'IA'} | Cartas IA: ${g.aiHand.length} | Mazo: ${g.deck.length}`;
}

function log(msg) {
  const l = document.getElementById('log');
  l.innerHTML = `<div>• ${msg}</div>` + l.innerHTML;
}

document.addEventListener('click', requestFullscreen, { once: true });
