const url = name => new URL('./assets/audio/' + name + '.mp3?v=jemmy-1', import.meta.url);
const foreground = new Audio();
const background = new Audio(url('lanterns'));
background.loop = true;
background.volume = 0.13;
let enabled = false;
let music = false;

function syncMusic() {
  if (enabled && music && foreground.paused) background.play().catch(() => {});
  else background.pause();
}

foreground.addEventListener('ended', syncMusic);
foreground.addEventListener('error', syncMusic);

export function startSound(value) {
  enabled = value;
  if (!enabled) foreground.pause();
  syncMusic();
}

export function setMusic(value) {
  music = value;
  syncMusic();
}

export function stopClip() {
  foreground.pause();
  syncMusic();
}

export async function playClip(name, { explicit = true } = {}) {
  if (!explicit && (!enabled || !foreground.paused)) return false;
  background.pause();
  foreground.src = url(name);
  foreground.volume = explicit ? 1 : 0.45;
  try {
    await foreground.play();
    return true;
  } catch {
    syncMusic();
    return false;
  }
}
