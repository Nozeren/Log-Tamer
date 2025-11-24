export function updateIndexSymbols() {
    // Select all index containers
    const indexContainers = document.querySelectorAll(".indices-container");

    indexContainers.forEach(container => {
        const summary = container.querySelector("summary");
        if (!summary) return;

        // Remove any existing symbol element
        let existingSymbol = summary.querySelector(".index-symbol");
        if (existingSymbol) existingSymbol.remove();

        // Create a span for the symbol
        const symbolSpan = document.createElement("span");
        symbolSpan.classList.add("index-symbol");
        symbolSpan.style.display = "inline-block";
        symbolSpan.style.width = "1em";
        symbolSpan.style.marginRight = "0.5em";
        symbolSpan.style.fontWeight = "bold";
        symbolSpan.style.transition = "transform 0.2s ease";

        // Check if the container has an error
        if (container.querySelector(".error")) {
            symbolSpan.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x-icon lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
            symbolSpan.style.color = "var(--error-clr)";
        } else {
            symbolSpan.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-icon lucide-check"><path d="M20 6 9 17l-5-5"/></svg>`;
            symbolSpan.style.color = "var(--success-clr)";
        }

        // Insert the symbol at the beginning of the summary
        summary.prepend(symbolSpan);
    });
}
