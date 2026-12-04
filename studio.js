import { el, button } from './dom.js';
import { playClip } from './audio.js';

const width = 960;
const height = 800;
const globe = { x: 480, y: 367, radius: 263 };
const palette = [
  ['★', 'Gold star'], ['❄', 'Snowflake'], ['✦', 'Sparkle'], ['🌲', 'Fir tree'],
  ['🏠', 'Cottage'], ['⛄', 'Snowman'], ['🦌', 'Reindeer'], ['🎁', 'Present'],
  ['🛷', 'Sleigh'], ['🔔', 'Bell'], ['🎀', 'Ribbon'], ['❤️', 'Heart']
];
const themes = {
  Midnight: ['#101f37', '#294250', '#f7d893'],
  Frost: ['#152e45', '#376572', '#d2f3ff'],
  Berry: ['#30162d', '#623349', '#ffdfbe']
};

function clamp(x, y) {
  const dx = x - globe.x;
  const dy = y - globe.y;
  const distance = Math.hypot(dx, dy);
  const limit = globe.radius - 24;
  if (distance <= limit) return { x, y };
  return { x: globe.x + dx * limit / distance, y: globe.y + dy * limit / distance };
}

function loadImage(image, path) {
  return new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = reject;
    image.src = new URL(path, import.meta.url);
  });
}

export function openStudio({ panel, state, save, school, showMap, editDetails }) {
  const wrapper = el('div', '', 'studio');
  const view = el('div', '', 'studio-view');
  const tools = el('div', '', 'studio-tools');
  wrapper.append(view, tools);
  panel.append(wrapper);

  const cv = el('canvas');
  cv.width = width * 1.5;
  cv.height = height * 1.5;
  cv.tabIndex = 0;
  cv.setAttribute('aria-label', 'Snow globe postcard. Use Add at centre and the movement buttons for keyboard placement.');
  cv.textContent = 'Snow globe preview.';
  view.append(cv);
  const ctx = cv.getContext('2d');
  if (!ctx) {
    view.append(el('p', 'This browser could not open the postcard canvas.'));
    button('Back to village', showMap, tools);
    return;
  }
  ctx.scale(1.5, 1.5);

  const landscape = new Image();
  const crest = new Image();
  const artwork = Promise.all([
    loadImage(landscape, './assets/village.webp'),
    loadImage(crest, './assets/' + school.crest)
  ]);
  let artworkReady = false;

  let chosen = palette[0][0];
  let selected = -1;
  let drag = null;
  let dirty = false;
  const decorations = el('div', '', 'palette');
  const note = el('p', '', 'studio-status');
  note.setAttribute('role', 'status');
  const instructions = el('p', 'Pick a decoration and tap inside the globe. Drag a decoration to move it, or use the movement buttons.');
  tools.append(el('h2', 'Decorations'), instructions, decorations);
  palette.forEach(([symbol, name]) => {
    const item = button(symbol, () => {
      chosen = symbol;
      decorations.querySelectorAll('button').forEach(node => node.setAttribute('aria-pressed', String(node === item)));
    }, decorations);
    item.title = name;
    item.setAttribute('aria-label', name);
    item.setAttribute('aria-pressed', String(symbol === chosen));
  });

  const themeLabel = el('label', 'Postcard colour');
  const theme = el('select');
  Object.keys(themes).forEach(name => theme.add(new Option(name, name)));
  theme.value = state.theme;
  theme.addEventListener('change', () => {
    state.theme = theme.value;
    save();
    draw();
  });
  themeLabel.append(theme);
  tools.append(themeLabel);

  const placement = el('div', '', 'actions');
  button('Add at centre', () => add(globe.x, globe.y), placement);
  const movement = el('div', '', 'movement');
  movement.setAttribute('role', 'group');
  movement.setAttribute('aria-label', 'Move selected decoration');
  const moves = { ArrowLeft: [-12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12], ArrowRight: [12, 0] };
  ['Left', 'Up', 'Down', 'Right'].forEach(label =>
    button(label, () => move(...moves['Arrow' + label]), movement)
  );
  const previous = button('Select another', () => {
    if (!state.decor.length) return;
    selected = (selected <= 0 ? state.decor.length : selected) - 1;
    selectedNote();
    draw();
  }, placement);
  const remove = button('Remove selected', () => {
    if (selected < 0) return;
    state.decor.splice(selected, 1);
    selected = Math.min(selected, state.decor.length - 1);
    save();
    selectedNote();
    draw();
  }, placement);

  tools.append(placement, movement, note);
  const downloadButton = button('Download competition postcard (PNG)', download, tools, 'gold');
  downloadButton.disabled = true;
  artwork.then(() => {
    artworkReady = true;
    downloadButton.disabled = false;
    draw();
  }).catch(() => { note.textContent = 'The postcard artwork could not load. Return to the village and reopen the studio.'; });
  const navigation = el('div', '', 'actions');
  button('Edit class details', editDetails, navigation);
  button('Back to village', showMap, navigation);
  tools.append(navigation, el('p', 'Send the downloaded PNG to your school organiser.'));

  function selectedNote() {
    const ornament = state.decor[selected];
    const label = palette.find(([symbol]) => symbol === ornament?.symbol)?.[1] || ornament?.symbol;
    note.textContent = label ? label + ' selected' : 'No decoration selected';
    remove.disabled = !ornament;
    previous.disabled = !state.decor.length;
    movement.querySelectorAll('button').forEach(node => { node.disabled = !ornament; });
  }

  function circle(x, y, radius) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
  }

  function draw(showSelection = true) {
    const [dark, light, gold] = themes[state.theme];
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, dark);
    gradient.addColorStop(1, light);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    if (crest.complete && crest.naturalWidth) {
      ctx.save();
      circle(88, 88, 39);
      ctx.clip();
      ctx.fillStyle = '#fff';
      ctx.fillRect(48, 48, 80, 80);
      ctx.drawImage(crest, 51, 51, 74, 74);
      ctx.restore();
      circle(88, 88, 40);
      ctx.strokeStyle = gold;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.lineWidth = 2;
    ctx.strokeStyle = gold;
    ctx.strokeRect(22, 22, width - 44, height - 44);
    ctx.globalAlpha = 0.38;
    for (let i = 0; i < 120; i++) {
      circle(30 + i * 137 % 900, 30 + i * 193 % 635, 1 + i % 4 * 0.4);
      ctx.fillStyle = gold;
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.save();
    circle(globe.x, globe.y, globe.radius);
    ctx.clip();
    ctx.fillStyle = '#294c68';
    ctx.fillRect(210, 100, 540, 540);
    if (landscape.complete && landscape.naturalWidth) {
      const crop = landscape.naturalHeight;
      ctx.drawImage(landscape, (landscape.naturalWidth - crop) / 2, 0, crop, crop, 216, 103, 528, 528);
    }
    const glass = ctx.createRadialGradient(420, 260, 20, 485, 390, 285);
    glass.addColorStop(0, '#f2fbff18');
    glass.addColorStop(0.75, '#07182c06');
    glass.addColorStop(1, '#09192da8');
    ctx.fillStyle = glass;
    ctx.fillRect(210, 100, 540, 540);

    state.decor.forEach((ornament, index) => {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '44px system-ui, Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif';
      ctx.fillStyle = ornament.symbol === '❄' ? '#e7f8ff' : gold;
      ctx.shadowColor = '#111a2b';
      ctx.shadowBlur = 7;
      ctx.fillText(ornament.symbol, ornament.x, ornament.y + 2);
      ctx.shadowBlur = 0;
      if (showSelection && selected === index) {
        circle(ornament.x, ornament.y, 27);
        ctx.strokeStyle = '#fff6db';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    });
    ctx.restore();

    circle(globe.x, globe.y, globe.radius);
    ctx.strokeStyle = gold;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(globe.x, globe.y, globe.radius - 10, 3.64, 4.42);
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#fff7de92';
    ctx.stroke();
    ctx.fillStyle = dark;
    ctx.fillRect(330, 608, 300, 30);
    ctx.strokeStyle = gold;
    ctx.strokeRect(330, 608, 300, 30);
    ctx.fillStyle = light;
    ctx.fillRect(308, 638, 344, 17);
    ctx.strokeRect(308, 638, 344, 17);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = gold;
    ctx.font = 'bold 42px Georgia, serif';
    ctx.fillText('Merry Christmas', 480, 64);
    ctx.font = 'bold 26px Georgia, serif';
    ctx.fillText(school.name, 480, 695, 876);
    ctx.font = '19px system-ui, sans-serif';
    ctx.fillStyle = '#fff8ec';
    ctx.fillText('Teacher: ' + state.teacher + '   ·   Class: ' + state.code, 480, 730, 876);
    ctx.font = 'bold 15px system-ui, sans-serif';
    ctx.fillStyle = gold;
    ctx.fillText('CHRISTMAS QUEST 2026', 480, 761);
  }

  function add(x, y) {
    if (state.decor.length >= 180) {
      note.textContent = 'The globe is full. Remove a decoration to make room.';
      return false;
    }
    state.decor.push({ symbol: chosen, ...clamp(x, y) });
    selected = state.decor.length - 1;
    save();
    selectedNote();
    draw();
    playClip('click', { explicit: false });
    return true;
  }

  function move(dx, dy) {
    const ornament = state.decor[selected];
    if (!ornament) return;
    Object.assign(ornament, clamp(ornament.x + dx, ornament.y + dy));
    save();
    draw();
  }

  function point(event) {
    const rect = cv.getBoundingClientRect();
    return { x: (event.clientX - rect.left) * width / rect.width, y: (event.clientY - rect.top) * height / rect.height };
  }

  cv.onpointerdown = event => {
    if (drag || event.button !== 0 || !event.isPrimary) return;
    const { x, y } = point(event);
    if (Math.hypot(x - globe.x, y - globe.y) > globe.radius) return;
    selected = -1;
    for (let index = state.decor.length - 1; index >= 0; index--) {
      const item = state.decor[index];
      if (Math.hypot(item.x - x, item.y - y) >= 28) continue;
      selected = index;
      break;
    }
    if (selected < 0 && !add(x, y)) return;
    const ornament = state.decor[selected];
    drag = { id: event.pointerId, dx: ornament.x - x, dy: ornament.y - y };
    selectedNote();
    draw();
    cv.setPointerCapture(event.pointerId);
  };

  cv.onpointermove = event => {
    if (drag?.id !== event.pointerId) return;
    const { x, y } = point(event);
    Object.assign(state.decor[selected], clamp(x + drag.dx, y + drag.dy));
    dirty = true;
    draw();
  };

  cv.onpointerup = cv.onpointercancel = cv.onlostpointercapture = event => {
    if (drag?.id !== event.pointerId) return;
    drag = null;
    if (dirty) save();
    dirty = false;
  };

  cv.onkeydown = event => {
    if (!moves[event.key] || selected < 0) return;
    event.preventDefault();
    move(...moves[event.key]);
  };

  function download() {
    if (!artworkReady) return;
    if (!state.teacher || !state.code) {
      note.textContent = 'Add a teacher name and tutor group in Class details before downloading.';
      return;
    }
    draw(false);
    const link = el('a');
    link.download = 'Christmas-Quest-2026-' + (state.code.replace(/[^a-z0-9_-]+/gi, '-') || 'class') + '.png';
    link.href = cv.toDataURL('image/png');
    document.body.append(link);
    link.click();
    link.remove();
    draw();
    note.textContent = 'Postcard ready. Look in your browser’s downloads.';
  }

  selectedNote();
  draw();
}
