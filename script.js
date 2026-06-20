// ===== floating petals =====
(function petals(){
  const field = document.getElementById('petalField');
  const symbols = ['❀','✿','♡','✦'];
  const count = window.innerWidth < 600 ? 10 : 18;
  for(let i=0;i<count;i++){
    const p = document.createElement('span');
    p.className = 'petal';
    p.textContent = symbols[Math.floor(Math.random()*symbols.length)];
    p.style.left = Math.random()*100 + 'vw';
    p.style.fontSize = (0.8 + Math.random()*1.2) + 'rem';
    p.style.animationDuration = (10 + Math.random()*14) + 's';
    p.style.animationDelay = (Math.random()*-20) + 's';
    field.appendChild(p);
  }
})();

// ===== intro: drop the needle =====
const startBtn = document.getElementById('startBtn');
const vinyl = document.getElementById('vinyl');
const tonearm = document.getElementById('tonearm');
const intro = document.getElementById('intro');
const mainContent = document.getElementById('mainContent');
const bgAudio = document.getElementById('bgAudio');

startBtn.addEventListener('click', () => {
  tonearm.classList.add('dropped');
  vinyl.classList.add('spinning');
  startBtn.disabled = true;
  startBtn.style.opacity = '0.6';
  startBtn.textContent = 'playing...';

  if (bgAudio.querySelector('source') || bgAudio.src) {
    bgAudio.volume = 0.5;
    bgAudio.play().catch(()=>{ /* autoplay may be blocked, that's fine */ });
  }

  setTimeout(() => {
    mainContent.classList.add('revealed');
    mainContent.scrollIntoView({ behavior:'smooth' });
  }, 900);
});

// ===== polaroid flip =====
document.querySelectorAll('.polaroid').forEach(card => {
  const toggle = () => card.classList.toggle('flipped');
  card.addEventListener('click', toggle);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  });
});

// ===== side B tracklist =====
document.querySelectorAll('.track-row').forEach(row => {
  row.addEventListener('click', () => {
    const track = row.closest('.track');
    const isOpen = track.classList.toggle('open');
    row.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
});

// ===== envelope open =====
const envelope = document.getElementById('envelope');
const letterPaper = document.getElementById('letterPaper');
const envelopeHint = document.querySelector('.envelope-hint');

function openEnvelope(){
  if (envelope.classList.contains('open')) return;
  envelope.classList.add('open');
  envelopeHint.textContent = 'opening...';
  setTimeout(() => {
    letterPaper.hidden = false;
    letterPaper.scrollIntoView({ behavior:'smooth', block:'center' });
    envelopeHint.textContent = 'now read it slow';
  }, 500);
}
envelope.addEventListener('click', openEnvelope);
envelope.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(); }
});
envelope.setAttribute('tabindex', '0');
envelope.setAttribute('role', 'button');
envelope.setAttribute('aria-label', 'Open the letter');

// ===== replay =====
document.getElementById('replayBtn').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior:'smooth' });
  setTimeout(() => {
    mainContent.classList.remove('revealed');
    tonearm.classList.remove('dropped');
    vinyl.classList.remove('spinning');
    startBtn.disabled = false;
    startBtn.style.opacity = '1';
    startBtn.textContent = 'drop the needle ♡';
    envelope.classList.remove('open');
    letterPaper.hidden = true;
    document.querySelectorAll('.polaroid.flipped').forEach(p => p.classList.remove('flipped'));
    document.querySelectorAll('.track.open').forEach(t => {
      t.classList.remove('open');
      t.querySelector('.track-row').setAttribute('aria-expanded', 'false');
    });
  }, 500);
});
