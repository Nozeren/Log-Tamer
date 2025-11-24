function sortByLineNumber(elements) {
    return elements.sort((a, b) => {
        const aNum = Number(a.dataset.line_number);
        const bNum = Number(b.dataset.line_number);
        return aNum - bNum;
    });
}

export function fillIndices() {
    let lineContainers = Array.from(document.querySelectorAll('.line-container'));
    const indicesContainers = Array.from(document.querySelectorAll('.indices-container'));

    const elementsToAppend = [];

    for (const indice of indicesContainers) {
        const startLine = Number(indice.dataset.first_line);
        const lastLine = Number(indice.dataset.last_line);

        const linesForBlock = lineContainers.filter(lineEl => {
            const lineNumber = Number(lineEl.dataset.line_number);
            return lineNumber >= startLine && lineNumber < lastLine;
        });

        linesForBlock.forEach(lineEl => indice.appendChild(lineEl));

        // Remove attached lines from lineContainers
        lineContainers = lineContainers.filter(lineEl => !linesForBlock.includes(lineEl));

        elementsToAppend.push(indice);
    }

    // Add remaining lines
    elementsToAppend.push(...lineContainers);

    // Sort all elements by line_number
    const sortedElements = sortByLineNumber(elementsToAppend);

    const fragment = document.createDocumentFragment();
    sortedElements.forEach(el => fragment.appendChild(el));
    const viewer = document.getElementById("viewer");
    viewer.appendChild(fragment);
}

export function fillBookmarks() {
    let linesNotInIndices = Array.from(
        document.querySelectorAll('.line-container:not(.indices-container .line-container)')
    );
    let indicesContainers = Array.from(document.querySelectorAll('.indices-container'));
    const bookmarksContainers = Array.from(document.querySelectorAll('.bookmarks-container'));
    const elementsToAppend = [];

    for (const bookmark of bookmarksContainers) {
        const startLine = Number(bookmark.dataset.first_line);
        const lastLine = Number(bookmark.dataset.last_line);

        // Indices in this bookmark range
        const indicesForBlock = indicesContainers.filter(indexEl => {
            const lineNumber = Number(indexEl.dataset.first_line);
            return lineNumber >= startLine && lineNumber < lastLine;
        });

        // Lines not in indices but in this bookmark range
        const linesForBlock = linesNotInIndices.filter(lineEl => {
            const lineNumber = Number(lineEl.dataset.line_number);
            return lineNumber >= startLine && lineNumber < lastLine;
        });

        // Append indices first, then remaining lines
        [...indicesForBlock, ...linesForBlock].forEach(el => bookmark.appendChild(el));

        // Remove attached indices and lines from the remaining lists
        indicesContainers = indicesContainers.filter(el => !indicesForBlock.includes(el));
        linesNotInIndices = linesNotInIndices.filter(el => !linesForBlock.includes(el));

        elementsToAppend.push(bookmark);
    }

    // Add any leftover indices or lines that didn't belong to a bookmark
    elementsToAppend.push(...indicesContainers, ...linesNotInIndices);

    // Sort by line number
    const sortedElements = sortByLineNumber(elementsToAppend);

    const fragment = document.createDocumentFragment();
    sortedElements.forEach(el => fragment.appendChild(el));
    const viewer = document.getElementById("viewer");
    viewer.appendChild(fragment);
}
