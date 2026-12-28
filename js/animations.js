// Animaciones del juego (JavaScript)
function animatePlay(cardElement, callback) {
  const rect = cardElement.getBoundingClientRect();
  const topRect = document.getElementById('topCard').getBoundingClientRect();
  const fly = cardElement.cloneNode(true);
  fly.classList.add('flying-card');
  fly.style.left = rect.left + 'px';
  fly.style.top = rect.top + 'px';
  fly.style.width = rect.width + 'px';
  fly.style.height = rect.height + 'px';
  fly.style.setProperty('--start-x', (rect.left - topRect.left) + 'px');
  fly.style.setProperty('--start-y', (rect.top - topRect.top) + 'px');
  document.body.appendChild(fly);
  cardElement.style.opacity = '0';
  setTimeout(() => {
    fly.remove();
    cardElement.style.opacity = '1';
    callback();
  }, 520);
}

function animateDraw(handDiv) {
  const last = handDiv.lastElementChild;
  if (last) last.classList.add('drawing-card');
}

window.animations = { animatePlay, animateDraw };
