import { createElement } from './utils.js';

export function renderBlocks(blocks, lineContainers) {
    const viewer = document.getElementById("viewer");

    for (const [blockName, block] of Object.entries(blocks)){
        for (const data of block){
            const details = createElement('details', { dataset: { first_line: data.first_line, last_line: data.last_line}, classNames: [blockName +'-container', 'tree-nav__item', 'is-expandable'] });
            const summary = createElement('summary', { text: data.name, classNames: [blockName + '-summary', 'tree-nav__item-title'] });
            details.appendChild(summary);

            viewer.appendChild(details);
        }
    }
}
