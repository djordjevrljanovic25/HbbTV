function handleSearchInput(keyCode) {
    if (keyCode === KEY_BACK || keyCode === 8) {
        back();
        return;
    }

    switch (keyCode) {
        case KEY_LEFT: if (state.kbCol > 0) state.kbCol--; break;
        case KEY_RIGHT: if (state.kbCol < keyboardLayout[state.kbRow].length - 1) state.kbCol++; break;
        case KEY_UP: if (state.kbRow > 0) state.kbRow--; break;
        case KEY_DOWN:
            if (state.kbRow < keyboardLayout.length - 1) {
                state.kbRow++;
                state.kbCol = Math.min(state.kbCol, keyboardLayout[state.kbRow].length - 1);
            }
            break;
        case KEY_ENTER:
            const char = keyboardLayout[state.kbRow][state.kbCol];
            typeCharacter(char);
            break;
    }
    renderKeyboard();
}

function typeCharacter(char) {
    if (char === 'DELETE') state.searchQuery = state.searchQuery.slice(0, -1);
    else if (char === 'CLEAR') state.searchQuery = "";
    else if (char === 'SPACE') state.searchQuery += " ";
    else state.searchQuery += char;

    const queryDisplay = document.getElementById('query-text');
    if (queryDisplay) queryDisplay.innerText = state.searchQuery || "_";

    performSearch();
}

function handleEPGInput(keyCode) {
    if (keyCode === KEY_BACK || keyCode === 8) {
        back();
        return;
    }

    switch (keyCode) {
        case KEY_LEFT:
            if (state.epgCol > 0) state.epgCol--;
            break;
        case KEY_RIGHT:
            if (state.epgCol < epgCategories[state.epgRow].programs.length - 1) {
                state.epgCol++;
            }
            break;
        case KEY_UP:
            if (state.epgRow > 0) {
                state.epgRow--;
                state.epgCol = Math.min(state.epgCol, epgCategories[state.epgRow].programs.length - 1);
            }
            break;
        case KEY_DOWN:
            if (state.epgRow < epgCategories.length - 1) {
                state.epgRow++;
                state.epgCol = Math.min(state.epgCol, epgCategories[state.epgRow].programs.length - 1);
            }
            break;
        case KEY_ENTER:
            console.log("EPG Entry Selected:", epgCategories[state.epgRow].programs[state.epgCol].title);
            break;
    }
    renderEPG();
}

function moveLeft() {
    if (state.isModalOpen) {
        state.modalButtonIndex = (state.modalButtonIndex === 0) ? 1 : 0;
        updateModalUI();
    } else if (state.col > 0) {
        state.col--;
        renderMenu();
    }
}

function moveRight() {
    if (state.isModalOpen) {
        state.modalButtonIndex = (state.modalButtonIndex === 0) ? 1 : 0;
        updateModalUI();
    } else if (state.col < menuCategories[state.row].items.length - 1) {
        state.col++;
        renderMenu();
    }
}

function moveUp() {
    if (state.isModalOpen) return;
    if (state.row > 0) {
        state.row--;
        state.col = Math.min(state.col, menuCategories[state.row].items.length - 1);
        renderMenu();
        setTimeout(scrollToRow, 50);
    }
}

function moveDown() {
    if (state.isModalOpen) return;
    if (state.row < menuCategories.length - 1) {
        state.row++;
        state.col = Math.min(state.col, menuCategories[state.row].items.length - 1);
        renderMenu();
        setTimeout(scrollToRow, 50);
    }
}

function selectItem() {
    if (state.isModalOpen) {
        state.modalButtonIndex === 0 ? playVideo() : removeModal();
    } else {
        showModalPreview();
    }
}

function back() {
    if (state.isVideoPlaying) {
        closeVideo();
    } else if (state.isModalOpen) {
        removeModal();
    } else if (state.isSearchOpen) {
        state.isSearchOpen = false;
        const searchDiv = document.querySelector('.search');
        if (searchDiv) searchDiv.classList.remove('show-div');
        showMenu();
    } else if (state.isEPGOpen) {
        state.isEPGOpen = false;
        const epgDiv = document.querySelector('.epg');
        if (epgDiv) epgDiv.classList.remove('show-div');
        showMenu();
    } else {
        const menu = document.querySelector('.menu');
        if (menu) menu.classList.remove('show-div');
    }
}

function scrollToRow() {
    const activeItem = document.querySelector('.movie-item.in-focus');
    if (activeItem) {
        activeItem.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
    }
}

function languageChange() {
    state.lang = (state.lang === 'rs') ? 'en' : 'rs';
    console.log("Language changed to:", state.lang);

    const menu = document.querySelector('.menu');
    if (menu && menu.classList.contains('show-div')) {
        renderMenu();
    }

    if (state.isModalOpen) {
        showModalPreview();
    }

    if (state.isEPGOpen) {
        renderEPG();
    }
}

document.addEventListener('keydown', (e) => {
    const keyCode = e.keyCode || e.which;

    if (state.isSearchOpen && ![KEY_RED, KEY_YELLOW, KEY_BLUE, KEY_GREEN].includes(keyCode)) {
        e.preventDefault();
        handleSearchInput(keyCode);
        return;
    }

    if (state.isEPGOpen && ![KEY_RED, KEY_YELLOW, KEY_BLUE, KEY_GREEN].includes(keyCode)) {
        e.preventDefault();
        handleEPGInput(keyCode);
        return;
    }

    const menu = document.querySelector('.menu');
    const isMenuOpen = menu && menu.classList.contains('show-div');

    if (keyCode === KEY_GREEN) {
        languageChange();
        e.preventDefault();
        return;
    }

    if (keyCode === KEY_RED) {
        if (state.isVideoPlaying) closeVideo();
        if (state.isModalOpen) removeModal();
        state.isSearchOpen = false;
        state.isEPGOpen = false;
        showMenu();
        return;
    }

    if (!isMenuOpen && !state.isVideoPlaying && !state.isSearchOpen && !state.isEPGOpen) return;

    if ([37, 38, 39, 40, 13, 8, 461].includes(keyCode)) {
        e.preventDefault();
    }

    switch (keyCode) {
        case KEY_YELLOW:
            if (state.isVideoPlaying) closeVideo();
            if (state.isModalOpen) removeModal();
            state.isEPGOpen = false;
            activateSearch();
            break;
        case KEY_BLUE:
            if (state.isVideoPlaying) closeVideo();
            if (state.isModalOpen) removeModal();
            state.isSearchOpen = false;
            state.isEPGOpen = true;
            renderEPG();
            break;
        case 37: moveLeft(); break;
        case 38: moveUp(); break;
        case 39: moveRight(); break;
        case 40: moveDown(); break;
        case 13: selectItem(); break;
        case 8: case 461: back(); break;
    }
});