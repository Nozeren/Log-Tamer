import { createElement } from './utils.js';

export function renderLine(numb, line) {

    const lineDiv = createElement('div', { classNames: ['line-container', 'line', 'tree-nave__item'], dataset: { line_number: numb } });

    /* Level */
    const levelDiv = createElement('div', { classNames: ['level-container', 'line']});
    const levelSpan = createElement('div', { classNames: [line.levelname.toLowerCase()], text: line.levelname });
    delete line.levelname;

    levelDiv.append(levelSpan);
    /* Time */
    const asctimeDiv = createElement('div', { classNames: ['asctime'], text: line.asctime.split(' ')[1], dataset: { tooltip: line.asctime}});
    delete line.asctime;

    lineDiv.append(asctimeDiv, levelDiv);

    /* Message and content */
    if (Object.keys(line).length > 1) {
        const details = createElement('details');
        const summary = createElement('summary', { classNames: ['line-summary'], text: line.message });
        delete line.message;
        const dataDiv = document.createElement('andypf-json-viewer');

        dataDiv.data = JSON.stringify(line);
        dataDiv.theme = "onedark";

        details.append(summary, dataDiv);
        lineDiv.appendChild(details);
    } else {
        const messageDiv = createElement('div', { classNames: ['message'],text: line.message });
        lineDiv.appendChild(messageDiv);
    }

    return lineDiv;
}
