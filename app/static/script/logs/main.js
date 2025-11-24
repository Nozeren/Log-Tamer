import { renderLine } from './lines.js';
import { renderBlocks } from './blocks.js';
import { updateIndexSymbols } from './indices_symbols.js';
import { fillIndices, fillBookmarks } from './fill_blocks.js';

window.addEventListener("load", async () => {
    const viewer = document.getElementById("viewer");
    const fragment = document.createDocumentFragment();
    const lineContainers = [];

    for (const [numb, line] of Object.entries(lines)) {
        const lineEl = renderLine(numb, line);
        fragment.appendChild(lineEl);
        lineContainers.push(lineEl);
    }
    viewer.appendChild(fragment);
    renderBlocks(blocks, lineContainers, viewer);
    fillIndices();
    fillBookmarks();
});
