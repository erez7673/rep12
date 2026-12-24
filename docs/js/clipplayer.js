// Player for the home exercises shown by a speaking coach (data and captions in homeclips.js): sound button, captions, repeats.
import { state, save } from './store.js';
import { esc, icon, motionReduced } from './ui.js';
import { t } from './i18n.js';
import { CLIPS, coachClipFile } from './homeclips.js';

const MV = 1; // bump when a clip or picture is replaced
const soundOn = () => !!state.settings.clipSound;
const soundBtn = (on) => `${on ? icon.sound : icon.mute} <span>${on ? t('Sound on') : t('Sound off')}</span>`;

export function coachClipHTML(ex, legend) {
  const f = coachClipFile(ex.id), still = motionReduced();
  return `<figure class="anim vid coach-ex" data-coach-ex="${ex.id}">
      <video src="${f}.mp4?v=${MV}" poster="${f}.jpg" ${still ? 'controls preload="metadata"' : 'preload="auto"'} muted playsinline aria-label="${esc(t('{name} animation', { name: ex.name }))}"></video>
      <p class="clip-cap" aria-hidden="true"></p>
      <div class="clip-btns">
        <button class="btn clip-sound" data-act="clip-sound" aria-pressed="${soundOn()}">${soundBtn(soundOn())}</button>
        <button class="btn" data-act="clip-again">${icon.play} <span>${t('From the start')}</span></button>
      </div>
      <figcaption>${legend}<span class="clip-ai">${t('AI-generated coach')}</span></figcaption>
    </figure>`;
}

// Plays with sound when the user chose it; if the phone refuses sound without a tap, plays silently.
function play(fig, v) {
  v.muted = !soundOn();
  v.play().catch(() => {
    if (v.muted) return;
    v.muted = true; mark(fig, false);
    v.play().catch(() => {});
  });
}

function mark(fig, on) {
  const b = fig.querySelector('.clip-sound');
  if (b) { b.innerHTML = soundBtn(on); b.setAttribute('aria-pressed', on); }
}

export function startCoachClips() {
  for (const fig of document.querySelectorAll('[data-coach-ex]')) {
    if (fig.dataset.running) continue;
    fig.dataset.running = '1';
    const clip = CLIPS[fig.dataset.coachEx], v = fig.querySelector('video'), cap = fig.querySelector('.clip-cap');
    const caption = () => {
      if (!fig.isConnected) { v.pause(); return; } // the sheet or page was closed: stop the voice
      const now = clip.cues.findLast(c => c[0] <= v.currentTime + 0.1);
      if (now && cap.textContent !== now[1]) cap.textContent = now[1];
    };
    caption();
    v.addEventListener('timeupdate', caption);
    v.addEventListener('ended', () => { if (fig.isConnected && !motionReduced()) { v.currentTime = clip.loop + 0.05; v.play().catch(() => {}); } });
    if (motionReduced()) { v.muted = !soundOn(); v.addEventListener('volumechange', () => mark(fig, !v.muted)); }
    else play(fig, v);
  }
}

// A clip that left the page or went to the background must not keep talking.
const pauseGone = () => document.querySelectorAll('[data-coach-ex] video').forEach(v => { if (document.hidden) v.pause(); else if (!motionReduced()) v.play().catch(() => {}); });
document.addEventListener?.('visibilitychange', pauseGone);

// Button actions; registered in views-gym.js (ui.js loads this file through pictures.js and anim.js, so it isn't ready here yet).
export const clipActions = {
  'clip-sound': (el) => {
    const fig = el.closest('[data-coach-ex]'), v = fig.querySelector('video');
    const on = v.muted; // what the user hears now decides, not the saved setting
    state.settings.clipSound = on; save();
    v.muted = !on; mark(fig, on);
    // Only silent repetitions left? Then start over, so the coach can be heard.
    if (on && v.currentTime >= CLIPS[fig.dataset.coachEx].loop - 1) v.currentTime = 0;
    v.play().catch(() => {});
  },
  'clip-again': (el) => { const v = el.closest('[data-coach-ex]').querySelector('video'); v.currentTime = 0; v.play().catch(() => {}); },
};
