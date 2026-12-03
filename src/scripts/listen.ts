// "Press play on a page" on /dino. Without this script the native <audio controls> shows. Here it is hidden and replaced
// by one custom button: aria-pressed says whether the clip plays. Sound starts only after a press (never autoplay) and
// the clip is fetched only then (preload="none"). When it ends it rewinds and the button resets.

const LABEL_IDLE = '0:06';
const LABEL_LOADING = 'Loading...';
const MESSAGE_FAILED = 'Sorry, the clip could not play. Press play to try again.';
const LOADING_DELAY_MS = 500;

interface Parts {
  button: HTMLButtonElement;
  audio: HTMLAudioElement;
  time: HTMLElement;
  note: HTMLElement | null;
}

function setPressed(parts: Parts, pressed: boolean): void {
  parts.button.setAttribute('aria-pressed', String(pressed));
  parts.button.removeAttribute('aria-busy');
  parts.time.textContent = LABEL_IDLE;
}

function showNote(parts: Parts, message: string): void {
  if (!parts.note) return;
  parts.note.textContent = message;
  parts.note.hidden = message === '';
}

function rewind(audio: HTMLAudioElement): void {
  audio.pause();
  audio.currentTime = 0;
}

function wire(button: HTMLButtonElement): void {
  const scope = button.closest<HTMLElement>('[data-listen-scope]');
  const audio = scope?.querySelector<HTMLAudioElement>('[data-listen-audio]');
  const time = button.querySelector<HTMLElement>('[data-listen-time]');
  if (!scope || !audio || !time) return;
  const parts: Parts = { button, audio, time, note: scope.querySelector<HTMLElement>('[data-listen-note]') };
  let loadingTimer = 0;
  const settle = (pressed: boolean) => {
    window.clearTimeout(loadingTimer);
    setPressed(parts, pressed);
  };
  const fail = () => {
    settle(false);
    showNote(parts, MESSAGE_FAILED);
    if (import.meta.env.DEV) console.debug('[dino] audio failed to play');
  };
  audio.addEventListener('ended', () => {
    audio.currentTime = 0;
    settle(false);
    if (import.meta.env.DEV) console.debug('[dino] audio ended, button reset');
  });
  // A pause from outside the button (a call, a media key, an OS audio interruption) resets it too.
  audio.addEventListener('pause', () => {
    if (!audio.ended) settle(false);
  });
  audio.addEventListener('playing', () => settle(true));
  audio.addEventListener('error', fail);
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true' || button.hasAttribute('aria-busy')) {
      rewind(audio);
      settle(false);
      return;
    }
    showNote(parts, '');
    if (audio.error) audio.load();
    button.setAttribute('aria-busy', 'true');
    loadingTimer = window.setTimeout(() => {
      if (button.hasAttribute('aria-busy')) time.textContent = LABEL_LOADING;
    }, LOADING_DELAY_MS);
    audio.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      fail();
    });
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !audio.paused) {
      rewind(audio);
      settle(false);
    }
  });
  audio.hidden = true;
  button.hidden = false;
}

document.querySelectorAll<HTMLButtonElement>('[data-listen]').forEach(wire);
