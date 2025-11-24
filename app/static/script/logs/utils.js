
export function createElement(tag, { classNames = [], text = "", dataset = {}} = {}) {
    const el = document.createElement(tag);
    classNames.forEach(cls => el.classList.add(cls));
    if (text) el.innerText = text;
    for (const key in dataset) {
        el.dataset[key] = dataset[key];
    }
    return el;
}
