import { createElement } from './utils.js';

export function renderBookmarks(bookmarks){
    const viewer = document.getElementById("viewer");
    for (const [bookmarkNumb, bookmark] of Object.entries(bookmarks)) {
        const bookmarkContainer = createElement('div', { 
            classNames: ['bookmark-container'], 
            dataset: { line_number: bookmarkNumb } 
        });

        const bookmarkTitle = createElement('div', { classNames: ['bookmark-title'] });
        bookmarkTitle.innerText = bookmark;
        bookmarkContainer.appendChild(bookmarkTitle);

        let inserted = false;

        // Loop through all lines
        const lines = viewer.querySelectorAll('.line');
        lines.forEach(lineEl => {
            const lineNumber = Number(lineEl.dataset.line_number);
            if (!inserted && lineNumber === Number(bookmarkNumb)) {
                viewer.insertBefore(bookmarkContainer, lineEl);
                inserted = true;
            }
        });
}
}
