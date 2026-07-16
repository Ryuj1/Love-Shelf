/*
  App logic — builds the shelf from LETTERS (see letters-data.js)
  and handles the open/close envelope animation.
  You shouldn't need to edit this file to personalize the site.
*/

document.getElementById('title').innerHTML = CONFIG.title;
document.getElementById('subtitle').textContent = CONFIG.subtitle;

// build shelf
const shelfRow = document.getElementById('shelfRow');
LETTERS.forEach((letter, i) => {
  const btn = document.createElement('button');
  btn.className = 'envelope';
  btn.setAttribute('aria-label', 'Open letter: ' + letter.tag);
  btn.innerHTML = `<span class="seal"></span><span class="tag">${letter.tag}</span>`;
  btn.addEventListener('click', () => openLetter(i));
  shelfRow.appendChild(btn);
});

// ambient dust motes
const motesEl = document.getElementById('motes');
for (let i = 0; i < 24; i++) {
  const m = document.createElement('div');
  m.className = 'mote';
  m.style.left = Math.random() * 100 + '%';
  m.style.top = Math.random() * 70 + '%';
  m.style.animationDelay = (Math.random() * 8) + 's';
  m.style.animationDuration = (10 + Math.random() * 10) + 's';
  motesEl.appendChild(m);
}

// overlay logic
const overlay = document.getElementById('overlay');
const bigEnvelope = document.getElementById('bigEnvelope');
const letterEl = document.getElementById('letter');
const letterTag = document.getElementById('letterTag');
const letterBody = document.getElementById('letterBody');
const letterSignoff = document.getElementById('letterSignoff');
const envelopeTag = document.getElementById('envelopeTag');
const closeBtn = document.getElementById('closeBtn');

let openTimers = [];

function openLetter(index) {
  const data = LETTERS[index];
  letterTag.textContent = data.tag;
  letterBody.textContent = data.body;
  letterSignoff.textContent = CONFIG.signOff;
  envelopeTag.textContent = data.tag;

  bigEnvelope.classList.remove('flap-open');
  letterEl.classList.remove('rising');
  closeBtn.classList.remove('show');

  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');

  clearTimers();
  openTimers.push(setTimeout(() => bigEnvelope.classList.add('flap-open'), 350));
  openTimers.push(setTimeout(() => letterEl.classList.add('rising'), 650));
  openTimers.push(setTimeout(() => closeBtn.classList.add('show'), 1000));
}

function closeLetter() {
  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
  clearTimers();
  bigEnvelope.classList.remove('flap-open');
  letterEl.classList.remove('rising');
  closeBtn.classList.remove('show');
}

function clearTimers() {
  openTimers.forEach(t => clearTimeout(t));
  openTimers = [];
}

closeBtn.addEventListener('click', closeLetter);
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeLetter();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && overlay.classList.contains('active')) closeLetter();
});
