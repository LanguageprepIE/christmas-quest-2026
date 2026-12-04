import { el } from './dom.js';
import { catalog } from './studio-catalog.js';

export function illustration(id, labelled = false) {
  const {group,index,name} = catalog[id];
  const art = el('span','','clue-art');
  art.style.backgroundImage = 'url("' + new URL('./assets/studio/' + group + '.png', import.meta.url) + '")';
  art.style.backgroundPosition = (index%3*50) + '% ' + (Math.floor(index/3)*50) + '%';
  if (labelled) {
    art.setAttribute('role','img');
    art.setAttribute('aria-label',name);
  } else art.setAttribute('aria-hidden','true');
  return art;
}

export function evidence(ids) {
  const board = el('div','','clue-board');
  ids.forEach((id,index) => {
    const cell = el('div','','clue-cell');
    cell.append(illustration(id,true),el('span',String.fromCharCode(65+index)));
    board.append(cell);
  });
  return board;
}
