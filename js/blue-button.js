function renderEPG() {
    const oldEpgList = document.querySelector('.epg-container');

    if (oldEpgList) oldEpgList.remove();
    const menuDiv = document.querySelector('.menu');
    if (menuDiv) menuDiv.classList.remove('show-div');

    const searchDiv = document.querySelector('.search');
    if (searchDiv) searchDiv.classList.remove('show-div');

    const epgDiv = document.querySelector('.epg');
    if (!epgDiv) return;

    epgDiv.classList.add('show-div');

    const times = ["08:00", "09:00", "10:00", "11:00", "12:00"];
    const timeHeaderHTML = times.map(t => `<div class="time-slot">${t}</div>`).join('');

    const rowsHTML = epgCategories.map((cat, rowIndex) => {
        const programsHTML = cat.programs.map((prog, colIndex) => {
            const isFocused = (state.isEPGOpen && rowIndex === state.epgRow && colIndex === state.epgCol) ? "in-focus" : "";

            return `
                <div class="epg-program ${isFocused}" data-type="${prog.type}">
                    <span class="prog-time">${prog.time}</span>
                    <span class="prog-title">${prog.title[state.lang]}</span>
                </div>
            `;
        }).join('');

        return `
            <div class="epg-row">
                <div class="epg-channel-name">${cat.channel}</div>
                <div class="epg-programs-container">
                    ${programsHTML}
                </div>
            </div>
        `;
    }).join('');

    let wordOne = state.lang == 'rs' ? 'Pritisnite Strelicu Nazad za povratak' : 'Click BACK to return';
    let wordTwo = state.lang == 'rs' ? 'TV Vodič' : 'EPG List';

    epgDiv.innerHTML = `
        <div class="epg-container">
            <h1 class="epg-title">${wordTwo}</h1>
            <div class="epg-time-bar">
                <div class="spacer"></div>
                ${timeHeaderHTML}
            </div>
            <div class="epg-grid">
                ${rowsHTML}
            </div>
            <div class="epg-hint">${wordOne}</div>
        </div>
    `;
}