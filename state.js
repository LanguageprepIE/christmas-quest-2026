const themes = ['Midnight', 'Frost', 'Berry'];
const empty = () => ({ teacher: '', code: '', done: [], progress: {}, decor: [], theme: 'Midnight', globe: null, started: false });

export const stateFor = (id, previousName) => {
  const key = 'christmas-quest-2026:' + id;
  let state = empty();
  try {
    const current = localStorage.getItem(key);
    const previous = !current && localStorage.getItem('quest26-v2:' + previousName);
    const saved = JSON.parse(current || previous);
    if (saved && Array.isArray(saved.done) && Array.isArray(saved.decor)) {
      state = {
        ...state,
        teacher: String(saved.teacher || '').slice(0, 60),
        code: String(saved.code || '').slice(0, 24),
        done: [...new Set(saved.done.filter(i => Number.isInteger(i) && i >= 0 && i < 5))],
        progress: saved.progress && typeof saved.progress === 'object' ? saved.progress : {},
        theme: themes.includes(saved.theme) ? saved.theme : 'Midnight',
        decor: saved.decor.filter(o => typeof o?.symbol === 'string' && Number.isFinite(o.x) && Number.isFinite(o.y))
          .slice(0, 180).map(o => previous ? {
            symbol: o.symbol,
            x: Math.max(230, Math.min(730, 480 + (o.x - 360) * 0.69)),
            y: Math.max(165, Math.min(650, 400 + (o.y - 440) * 0.64))
          } : o),
        globe: saved.globe || null,
        started: !!saved.started
      };
    }
  } catch {}

  return {
    state,
    save() { try { localStorage.setItem(key, JSON.stringify(state)); } catch {} },
    reset() { Object.assign(state, empty()); }
  };
};
