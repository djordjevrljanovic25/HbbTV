function closeVideo() {
    const player = document.querySelector('#video-player-container');
    if (player) {
        player.remove();
        state.isVideoPlaying = false;
        state.videoUrl = null;
    }
}

function renderMenu() {
    const searchDiv = document.querySelector('.search');
    if (searchDiv) searchDiv.classList.remove('show-div');

    const epgDiv = document.querySelector('.epg');
    if (epgDiv) epgDiv.classList.remove('show-div')

    const mainDiv = document.querySelector('.menu');
    if (!mainDiv || typeof menuCategories === 'undefined') return;

    mainDiv.innerHTML = menuCategories.map((category, rowIndex) => {
        const cardsHTML = category.items.map((item, colIndex) => {
            const isFocused = (rowIndex === state.row && colIndex === state.col) ? "in-focus" : "";
            return `<div class="movie-item ${isFocused}" id="${item.id}">
                        <img src="${item.image}" alt="${item.title}" />
                        <p class='movie-title'>${item.title}</p>
                    </div>`;
        }).join('');

        return `<div class="column" id="row-${rowIndex}">
                    <h2 class='movies-title'>${category.title[state.lang]}</h2>
                    <div class="items-viewport">
                        <div class="container">
                            ${cardsHTML}
                        </div>
                    </div>
                </div>`;
    }).join('');
    scrollToRow();
}

function showModalPreview() {

    const oldModal = document.querySelector('.movie-modal');
    if (oldModal) oldModal.remove();

    const inFocusDiv = document.querySelector('.movie-item.in-focus');
    if (!inFocusDiv) return;

    let selectedMovie = null;
    menuCategories.forEach(cat => {
        const found = cat.items.find(item => item.id === inFocusDiv.id);
        if (found) selectedMovie = found;
    });

    if (!selectedMovie) return;
    state.videoUrl = selectedMovie.videoUrl;
    state.isModalOpen = true;
    state.modalButtonIndex = 0;

    let wordOne = state.lang == 'rs' ? 'Reditelj' : 'Producent';
    let wordTwo = state.lang == 'rs' ? 'Opis' : 'Description';
    let wordThree = state.lang == 'rs' ? 'Pusti' : 'Play';
    let wordTFour = state.lang == 'rs' ? 'Nazad' : 'Back';
    let wordSix = state.lang == 'rs' ? 'Glumci' : 'Actors';

    const allActors = selectedMovie?.actors.map((item) => item).join(', ');

    const modalHTML = `
        <div class="movie-modal">
            <div class="modal-content">
                <img class="modal-backdrop" src="${selectedMovie.image}" />
                <div class="modal-info">
                    <h1>${selectedMovie.title} (${selectedMovie.year})</h1>
                    <p><strong>${wordOne}:</strong> ${selectedMovie.director || selectedMovie.creator}</p>
                    <p><strong>${wordTwo}:</strong> ${selectedMovie.description[state.lang]}</p>
                    <p><strong>${wordSix}:</strong> ${allActors}</p>
                    <div class="modal-actions">
                        <div class="play-btn in-focus ${state.modalButtonIndex === 0 ? 'in-focus' : ''}">${wordThree}</div>
                        <div class="play-btn ${state.modalButtonIndex === 1 ? 'in-focus' : ''}">${wordTFour}</div>
                    </div>
                </div>
            </div>
        </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function updateModalUI() {
    const buttons = document.querySelectorAll('.modal-actions .play-btn');
    buttons.forEach((btn, index) => {
        btn.classList.toggle('in-focus', index === state.modalButtonIndex);
    });
}

function removeModal() {
    const modal = document.querySelector('.movie-modal');
    if (modal) {
        modal.remove();
        state.isModalOpen = false;
    }
}

function playVideo() {
    removeModal();
    const menu = document.querySelector('.menu');
    if (menu) menu.classList.remove('show-div');

    state.isVideoPlaying = true;
    const playerHTML = `
        <div id="video-player-container">
            <video id="main-video" width="1280" height="704" autoplay controls>
                <source src="${state.videoUrl}" type="video/mp4">
            </video>
        </div>`;
    document.body.insertAdjacentHTML('beforeend', playerHTML);
    document.getElementById('main-video').onended = closeVideo;
}

function showMenu() {
    const menu = document.querySelector('.menu');
    const searchDiv = document.querySelector('.search');
    if (searchDiv) searchDiv.classList.remove('show-div');
    if (menu) {
        state.row = 0; state.col = 0;
        menu.classList.add('show-div');
        renderMenu();
    }
}

window.onload = function () {
    try {
        const appMgr = document.getElementById('applicationManager');
        const app = appMgr.getOwnerApplication(document);
        app.show();
        app.privateData.keyset.setValue(0x1F);
    } catch (e) { }
    document.body.focus();
};