function activateSearch() {
    const menuDiv = document.querySelector('.menu');
    if (menuDiv) menuDiv.classList.remove('show-div');

    const epgDiv = document.querySelector('.epg')
    if (epgDiv) {
        epgDiv.classList.remove('show-div')
    }

    state.isSearchOpen = true;
    state.searchQuery = "";
    state.kbRow = 0;
    state.kbCol = 0;

    const searchHTML = `
        <div id="search-screen">
            <div class="search-left">
                <div class="search-input-display">Traži: <span id="query-text">_</span></div>
                <div id="virtual-keyboard"></div>
            </div>
            <div class="search-right">
                <h2>Rezultati</h2>
                <div id="search-results"><p>Unesite pojam za pretragu...</p></div>
            </div>
        </div>`;

    const searchDiv = document.querySelector('.search');
    if (searchDiv) {
        searchDiv.classList.add('show-div');
        searchDiv.innerHTML = searchHTML;
    }
    renderKeyboard();
}

function renderKeyboard() {
    const kbDiv = document.getElementById('virtual-keyboard');
    if (!kbDiv) return;

    kbDiv.innerHTML = keyboardLayout.map((row, rIdx) => `
        <div class="kb-row">
            ${row.map((key, cIdx) => {
        const isFocused = (rIdx === state.kbRow && cIdx === state.kbCol) ? 'in-focus' : '';
        return `<div class="key ${isFocused}">${key}</div>`;
    }).join('')}
        </div>`).join('');
}

function performSearch() {
    const resultsDiv = document.getElementById('search-results');
    if (!resultsDiv) return;

    const query = state.searchQuery.toLowerCase().trim();

    if (query === '') {
        resultsDiv.innerHTML = "<p>Unesite pojam za pretragu...</p>";
        return;
    }

    const allMovies = menuCategories.flatMap(cat => cat.items);
    const filtered = allMovies.filter(movie =>
        movie.title.toLowerCase().includes(query)
    );

    if (filtered.length === 0) {
        resultsDiv.innerHTML = "<p>Nema rezultata.</p>";
    } else {
        resultsDiv.innerHTML = filtered.map(movie => `
            <div class="search-result-item">
                <img src="${movie.image}" />
                <p>${movie.title}</p>
            </div>`).join('');
    }
}