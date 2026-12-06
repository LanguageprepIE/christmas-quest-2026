import { schools, introduction } from './schools.js?v=jemmy-1';
import { missions } from './missions.js?v=keeper-1';
import { el, button } from './dom.js';
import { playClip, startSound, stopClip, setMusic } from './audio.js?v=jemmy-1';
import { stateFor } from './state.js';
import { openStudio } from './studio.js?v=postcard-1';
import { evidence, illustration } from './challenge-art.js';
import { catalog } from './studio-catalog.js';

const schoolId = document.body.dataset.school;
const school = schools[schoolId];
const { state, save, reset } = stateFor(schoolId, school.previousName);
const app = document.querySelector('#app');
let sound = false;
let music = false;
let audioRevision = 0;
let celebration = false;

const identity = document.querySelector('#school');
const crest = el('img');
crest.alt = '';
crest.src = new URL('./assets/' + school.crest, import.meta.url);
identity.append(crest, el('span', school.name));
document.title = 'Christmas Quest 2026 | ' + school.name;

function toggle(node, active, label) {
  node.textContent = label;
  node.setAttribute('aria-pressed', String(active));
}

const soundButton = document.querySelector('#sound');
const musicButton = document.querySelector('#music');
const audioNote = document.querySelector('#audio-note');

function enableSound(value) {
  audioRevision++;
  sound = value;
  startSound(value);
  toggle(soundButton, value, value ? 'Sound on' : 'Sound off');
  musicButton.disabled = !value;
  audioNote.textContent = '';
}

soundButton.onclick = () => enableSound(!sound);
musicButton.onclick = () => {
  music = !music;
  setMusic(music);
  toggle(musicButton, music, music ? 'Music on' : 'Music off');
};

function screen(title, subtitle, style = '') {
  audioRevision++;
  stopClip();
  audioNote.textContent = '';
  const panel = el('section', '', 'panel ' + style);
  const heading = el('h1', title);
  heading.tabIndex = -1;
  panel.append(heading);
  if (subtitle) panel.append(el('p', subtitle, 'lead'));
  app.replaceChildren(panel);
  if (document.activeElement?.tagName !== 'INPUT') heading.focus({ preventScroll: true });
  window.scrollTo(0, 0);
  return panel;
}

async function hear(id) {
  if (!sound) enableSound(true);
  const revision = ++audioRevision;
  audioNote.textContent = '';
  const played = await playClip(id);
  if (!played && revision === audioRevision) audioNote.textContent = 'Audio is unavailable. Use the written clue or transcript.';
}

function narration(parent, id, label, transcript) {
  const block = el('div', '', 'narration');
  button(label, () => hear(id), block);
  const details = el('details');
  details.append(el('summary', 'Transcript'), el('p', transcript));
  block.append(details);
  parent.append(block);
}

function keeperBriefing(parent, clips) {
  const card = el('div', '', 'keeper-briefing');
  const frame = el('div', '', 'keeper-portrait');
  const portrait = el('img');
  portrait.src = new URL('./assets/' + school.radioPortrait, import.meta.url);
  portrait.alt = '';
  portrait.width = portrait.height = 88;
  frame.append(portrait);
  if (school.radioUniformCrest) {
    const badge = crest.cloneNode();
    badge.className = 'keeper-uniform-crest';
    frame.append(badge);
  }
  const controls = el('div');
  controls.append(el('p', 'The Radio Keeper', 'keeper-name'));
  clips.forEach(clip => narration(controls, ...clip));
  card.append(frame, controls);
  parent.append(card);
}

function field(form, label, name, value, example, size) {
  const wrapper = el('label', label);
  const input = el('input');
  input.name = name;
  input.value = value;
  input.placeholder = example;
  input.maxLength = size;
  input.autocomplete = 'off';
  input.required = true;
  wrapper.append(input);
  form.append(wrapper);
  return input;
}

function home(settings = false) {
  const panel = screen(settings ? 'Class details' : 'The Lost Magic of Christmas',
    settings ? 'These details appear on your class’s competition postcard.' : 'Five missing stars. One village in chaos. Can your class get Christmas working again?',
    settings ? '' : 'hero');
  if (!settings) {
    const brand = el('p', 'Christmas Quest 2026', 'eyebrow');
    panel.prepend(brand);
    keeperBriefing(panel, [
      [schoolId + '-welcome', 'Play school welcome', school.welcome],
      ['intro', 'Play the story', introduction]
    ]);
  }

  const form = el('form', '', 'setup');
  const teacher = field(form, 'Teacher name', 'teacher', state.teacher, 'e.g. Ms Murphy', 60);
  const code = field(form, 'Class / Tutor group', 'code', state.code, 'e.g. 2A', 24);
  const disclosure = el('p', 'Use your tutor group or class code. Details and progress stay in this browser.');
  disclosure.className = 'setup-note';
  form.append(disclosure);
  const actions = el('div', '', 'actions setup-actions');
  const submit = el('button', settings ? 'Save class details' : state.started ? 'Continue with these details' : 'Begin adventure', 'gold');
  submit.type = 'submit';
  actions.append(submit);
  if (state.started) {
    button(settings ? 'Cancel' : 'Resume saved adventure', showMap, actions);
    button('Start a new class', () => {
      if (!confirm('Replace the saved progress and artwork for this school on this browser?')) return;
      reset();
      celebration = false;
      save();
      home();
    }, actions);
  }
  form.append(actions);
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const input of [teacher, code]) {
      if (!input.value.trim()) {
        input.value = '';
        input.reportValidity();
        return;
      }
    }
    state.teacher = teacher.value.trim();
    state.code = code.value.trim();
    state.started = true;
    save();
    showMap();
  });
  panel.append(form);
  if (!settings) panel.append(el('p', 'Created by ' + school.credit, 'school-credit'));
}

function showMap() {
  const all = state.done.length === 5;
  const panel = screen('The winter village', all ? 'Christmas is back! The whole village is lit.' :
    'Pick a place to repair. Discuss the evidence and agree what to do together.', 'village');
  const meter = el('div', '', 'meter');
  meter.append(el('span', '★'.repeat(state.done.length) + '☆'.repeat(5 - state.done.length), 'stars'),
    el('span', state.done.length + ' of 5 stars restored'));
  meter.firstElementChild.setAttribute('aria-hidden', 'true');
  const mapIntro = el('div', '', 'map-intro');
  mapIntro.append(...panel.children, meter);
  panel.append(mapIntro);

  const map = el('div', '', 'map repair-map' + (all ? ' fully-restored' : ''));
  const lighting = el('div', '', 'village-lighting');
  lighting.setAttribute('aria-hidden', 'true');
  map.append(lighting);
  missions.forEach((mission, index) => {
    const done = state.done.includes(index);
    const stop = button('', () => missionEntry(index), map, 'stop stop-' + mission.id + (done ? ' restored' : ''));
    const symbol = el('span', done ? '★' : mission.icon, 'map-icon');
    symbol.setAttribute('aria-hidden', 'true');
    if (done) lighting.append(el('span', '✦', 'village-lamp lamp-' + mission.id));
    stop.append(symbol, el('strong', mission.name), el('small', done ? 'Back in service' : state.progress[mission.id] ?
      state.progress[mission.id] + ' repairs made' : mission.subtitle));
  });
  panel.append(map);

  const actions = el('div', '', 'actions map-actions');
  if (state.done.length === 5) button('Open Snow Globe Studio', studio, actions, 'gold');
  else actions.append(el('p', 'Restore all five stars to unlock Snow Globe Studio.'));
  button('Class details', () => home(true), actions);
  if (document.fullscreenEnabled) {
    button('Toggle full screen', async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch {
        audioNote.textContent = 'Full screen is unavailable in this browser.';
      }
    }, actions);
  }
  mapIntro.append(actions);
}

function missionEntry(index) {
  const mission = missions[index];
  const panel = screen(mission.name, mission.subtitle + ' · ' + mission.challenges.length + ' repairs', 'mission ' + mission.id);
  panel.append(el('p', mission.intro, 'story'));
  const step = state.done.includes(index) ? 0 : savedStep(mission);
  const actions = el('div', '', 'actions');
  button(step ? 'Continue mission' : 'Start mission', () => challenge(index, step), actions, 'gold');
  button('Back to village', showMap, actions);
  const briefing = ['repair-' + mission.id, 'Play the emergency briefing', mission.intro];
  if (mission.id === 'fm') keeperBriefing(panel, [briefing]);
  else narration(panel, ...briefing);
  panel.append(actions);
}

function savedStep(mission) {
  const step = state.progress[mission.id];
  return Number.isInteger(step) && step > 0 && step < mission.challenges.length ? step : 0;
}

function challenge(index, step) {
  const mission = missions[index];
  const question = mission.challenges[step];
  const options = question.schoolLetter
    ? question.options.map((line, i) => i === question.sequence[0] ? school.letterGreeting : line)
    : question.options;
  const panel = screen(mission.name, mission.subtitle + ' · Repair ' + (step + 1) + ' of ' + mission.challenges.length, 'challenge ' + mission.id);
  const gauges = el('p', '', 'repair-gauge');
  for (let i=0; i<mission.challenges.length; i++) gauges.append(el('span',i<step?'◆':'◇',i<step?'lit':''));
  gauges.setAttribute('aria-hidden','true');
  panel.append(gauges);
  if (mission.id === 'fm') {
    const dial = el('p','Signal unstable','radio-signal');
    dial.setAttribute('role','status');
    const station = el('div', '', 'radio-line');
    station.append(dial, el('p', school.radioCall));
    panel.append(station);
  }
  panel.append(el('h2', question.prompt, 'question'));
  if (question.props) {
    const props = el('ul', '', 'props');
    question.props.forEach(prop => props.append(el('li', prop)));
    panel.append(props);
  }
  if (question.illustrations) {
    const pictures = el('div','','clue-rebus');
    question.illustrations.forEach(id=>pictures.append(illustration(id,true)));
    panel.append(pictures);
  }
  if (question.audio) button('Play or replay the sound', () => hear(question.audio), panel, 'audio-clue');
  if (question.samples) {
    const clips = el('div','','actions sample-buttons');
    question.samples.forEach((clip,i)=>button('Listen to '+options[i],()=>hear(clip),clips));
    panel.append(clips);
  }

  const choices = el('div', '', question.board ? 'answers clue-board' : 'answers');
  const selected = el('ol', '', 'sequence');
  const feedback = el('p', '', 'feedback');
  feedback.setAttribute('role', 'status');
  feedback.setAttribute('aria-atomic', 'true');
  const hint = el('details');
  hint.append(el('summary', question.audio ? 'Read a written clue' : 'Show a hint'), el('p', question.hint));
  const actions = el('div', '', 'actions');
  const next = button(step === mission.challenges.length - 1 ? 'Recover the star' : 'Next repair', () => {
    if (step + 1 === mission.challenges.length) complete(index);
    else challenge(index, step + 1);
  }, actions, 'gold');
  next.hidden = true;
  let picked = 0;
  let misses = 0;
  let lastIncorrect = null;
  const revealAfter = 3;

  function showFeedback(kind, message) {
    feedback.dataset.result = kind;
    feedback.textContent = message;
  }

  function incorrect(choice) {
    lastIncorrect?.classList.remove('incorrect-choice');
    lastIncorrect = choice;
    choice.classList.add('incorrect-choice');
    misses++;
    const remaining = revealAfter - misses;
    reveal.hidden = remaining > 0;
    const retry = question.sequence ? 'Try another item for this position.' : 'Talk it through and try another answer.';
    const help = remaining > 0
      ? 'You can reveal the answer after ' + remaining + (remaining === 1 ? ' more miss.' : ' more misses.')
      : 'You can keep trying or reveal the answer.';
    const mishap = ['The elf has filed that under “nearly”.','The machine made a noise of mild disagreement.','The reindeer requests a second opinion.'];
    showFeedback('retry', mishap[(misses-1)%mishap.length] + ' ' + retry + ' ' + help);
    if (sound) { stopClip(); playClip('repair-retry', {explicit:false}); }
  }

  function finish(revealed = false) {
    lastIncorrect?.classList.remove('incorrect-choice');
    if (revealed && question.sequence) {
      selected.replaceChildren(...question.sequence.map(i => el('li', options[i])));
    }
    const answerButtons = choices.querySelectorAll('button');
    if (!question.sequence) answerButtons[question.answer].classList.add('correct-choice');
    answerButtons.forEach(b => { b.disabled = true; });
    const result = revealed ? 'Repair walkthrough. ' : question.repair + '! ';
    showFeedback(revealed ? 'revealed' : 'correct', result + question.explanation);
    gauges.children[step].textContent='◆';
    gauges.children[step].classList.add('lit');
    if (mission.id==='fm') {
      panel.classList.add('radio-repaired');
      panel.querySelector('.radio-signal').textContent='Signal clear';
    }
    if (question.repaired) {
      button('Play the repaired recording',()=>hear(question.repaired),actions);
    }
    if (sound) {
      stopClip();
      playClip(question.repaired || 'star', {explicit:false});
    }
    reveal.hidden = true;
    next.hidden = false;
    next.focus({preventScroll:true});
    if (!state.done.includes(index) && step + 1 < mission.challenges.length) {
      state.progress[mission.id] = step + 1;
      save();
    }
  }

  if (question.sequence) {
    choices.append(el('p', 'Choose one item at a time, starting with the first.', 'sequence-instruction'), selected);
  }
  options.forEach((option, i) => {
    const choice = button(option, event => {
    if (question.sequence) {
      if (question.sequence[picked] === i) {
        selected.append(el('li', option));
        lastIncorrect?.classList.remove('incorrect-choice');
        event.currentTarget.classList.add('correct-choice');
        event.currentTarget.disabled = true;
        picked++;
        if (picked === question.sequence.length) finish();
        else {
          showFeedback('placed', 'That’s in the right place. Which comes next?');
          choices.querySelector('button:not(:disabled)')?.focus();
        }
      } else incorrect(event.currentTarget);
    } else if (question.answer === i) finish();
    else incorrect(event.currentTarget);
    }, choices);
    if (question.board) {
      choice.prepend(illustration(question.board[i]));
      choice.setAttribute('aria-label',option + ' · ' + catalog[question.board[i]].name);
    }
  });

  const reveal = button('Reveal the answer', () => finish(true), actions);
  reveal.hidden = true;
  button('Back to village', showMap, actions);
  if (question.memory) {
    const photo=el('section');
    photo.append(el('h3','Dispatch photo'),evidence(question.memory));
    const camera=el('section');
    camera.append(el('h3','Live camera'),evidence(question.liveFrame));
    camera.hidden=true;
    choices.hidden=true;
    panel.append(photo);
    button('Switch to live camera',event=>{
      photo.hidden=!photo.hidden;
      choices.hidden=camera.hidden=!photo.hidden;
      event.currentTarget.textContent=photo.hidden?'Reopen dispatch photo':'Switch to live camera';
    },panel);
    panel.append(camera);
  }
  if (question.before) {
    const comparison = el('div','','clue-comparison');
    const first = el('div');
    first.append(el('h3','Take 1'),evidence(question.before));
    const second = el('div');
    second.append(el('h3','Take 2'),choices);
    comparison.append(first,second);
    panel.append(comparison);
  } else panel.append(choices);
  panel.append(feedback,hint,actions);
}

function complete(index) {
  const mission = missions[index];
  const newStar = !state.done.includes(index);
  if (newStar) state.done.push(index);
  delete state.progress[mission.id];
  save();
  const all = state.done.length === 5;
  const panel = screen(mission.star + ' Star restored', mission.reward, 'reward ' + mission.id);
  const star = el('div', '★', 'reward-star');
  star.setAttribute('aria-hidden', 'true');
  panel.append(star, el('p', all ? 'All five stars are back. Your class has unlocked Snow Globe Studio.' : state.done.length + ' of 5 stars restored.'));
  if (all) panel.classList.add('village-finale');
  if (mission.credits) {
    const details=el('details');
    details.append(el('summary','Christmas FM music credits'));
    const list=el('ul');
    for (const [title,source,changes] of mission.credits) {
      const row=el('li');
      const track=el('a',title);
      track.href=source;
      const licence=el('a','CC BY 4.0');
      licence.href='https://creativecommons.org/licenses/by/4.0/';
      row.append(track,' · ',licence,' · '+changes);
      list.append(row);
    }
    details.append(list);
    panel.append(details);
  }
  const actions = el('div', '', 'actions');
  if (all) button('Open the studio gift', () => { celebration = true; studio(); }, actions, 'gold');
  button('Return to village', showMap, actions, all ? '' : 'gold');
  panel.append(actions);
  if (newStar) playClip(all ? 'celebrate' : 'star', { explicit: false });
}

function studio() {
  if (state.done.length !== 5) return showMap();
  const panel = screen('Snow Globe Studio', 'Make a Christmas postcard together. Take turns choosing what to add and where to place it.', 'studio-panel');
  if (celebration) {
    playClip('gift', { explicit: false });
    celebration = false;
  }
  narration(panel, schoolId + '-finale', 'Play school farewell', school.finale);
  openStudio({ panel, state, save, school, showMap, editDetails: () => home(true) });
}

home();
