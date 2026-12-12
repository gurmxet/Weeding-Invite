window.addEventListener('pageshow', () => {
  const root = document.documentElement;
  const previousBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  root.scrollTop = 0;
  document.body.scrollTop = 0;
  window.setTimeout(() => window.scrollTo(0, 0), 80);
  window.setTimeout(() => window.scrollTo(0, 0), 320);
  requestAnimationFrame(() => { root.style.scrollBehavior = previousBehavior; });
}, { once: true });

const target = new Date('2026-12-25T20:00:00+05:30').getTime();
const parts = ['days', 'hours', 'minutes', 'seconds'].map((id) => document.getElementById(id));
function updateCountdown() {
  const remaining = Math.max(0, target - Date.now());
  const values = [
    Math.floor(remaining / 86400000),
    Math.floor((remaining % 86400000) / 3600000),
    Math.floor((remaining % 3600000) / 60000),
    Math.floor((remaining % 60000) / 1000)
  ];
  parts.forEach((part, index) => { part.textContent = String(values[index]).padStart(2, '0'); });
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
});
navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
}));

const weddingAudio = document.getElementById('wedding-audio');
const musicToggle = document.getElementById('music-toggle');
function syncMusicControl() {
  const playing = !weddingAudio.paused;
  musicToggle.classList.toggle('is-playing', playing);
  musicToggle.setAttribute('aria-pressed', String(playing));
  musicToggle.setAttribute('aria-label', playing ? 'Pause wedding music' : 'Play wedding music');
  musicToggle.querySelector('.music-indicator').textContent = playing ? 'Ⅱ' : '▶';
}
weddingAudio.volume = 0.48;
weddingAudio.addEventListener('play', syncMusicControl);
weddingAudio.addEventListener('pause', syncMusicControl);
musicToggle.addEventListener('click', async () => {
  if (weddingAudio.paused) {
    try { await weddingAudio.play(); } catch { syncMusicControl(); }
  } else {
    weddingAudio.pause();
  }
});
syncMusicControl();
// Start with sound when the browser permits it; if autoplay is blocked, the floating control starts playback on tap.
const splash = document.getElementById('splash');
function openInvitation(startMusic) {
  // play() runs inside the tap handler, which is what lets iPhone/Android browsers allow sound.
  if (startMusic) weddingAudio.play().catch(syncMusicControl);
  document.body.classList.remove('splash-on');
  if (splash) {
    splash.classList.add('is-hidden');
    window.setTimeout(() => splash.remove(), 900);
  }
  window.scrollTo(0, 0);
}
const splashOpen = document.getElementById('splash-open');
if (splashOpen) splashOpen.addEventListener('click', () => openInvitation(true));
// Some desktop browsers allow autoplay with sound; if so, skip the cover. Otherwise the cover waits for a tap.
weddingAudio.play().then(() => openInvitation(false)).catch(syncMusicControl);

// Pause when the tab/app goes to the background, resume when it comes back.
let resumeAfterHidden = false;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { resumeAfterHidden = !weddingAudio.paused; weddingAudio.pause(); }
  else if (resumeAfterHidden) { weddingAudio.play().catch(syncMusicControl); resumeAfterHidden = false; }
});
