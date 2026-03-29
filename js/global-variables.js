const KEY_RED = 403, KEY_GREEN = 404, KEY_YELLOW = 405, KEY_BLUE = 406;
const KEY_UP = 38, KEY_DOWN = 40, KEY_LEFT = 37, KEY_RIGHT = 39;
const KEY_ENTER = 13, KEY_BACK = 461;

let state = {
    row: 0,
    col: 0,
    kbRow: 0,
    kbCol: 0,
    isSearchOpen: false,
    searchQuery: "",
    lang: 'rs',
    isModalOpen: false,
    isVideoPlaying: false,
    videoUrl: null,
    epgRow: 0,
    epgCol: 0,
    isEPGOpen: false,
    modalButtonIndex: 0,
};



const keyboardLayout = [
    ['A', 'B', 'C', 'D', 'E', 'F'],
    ['G', 'H', 'I', 'J', 'K', 'L'],
    ['M', 'N', 'O', 'P', 'Q', 'R'],
    ['S', 'T', 'U', 'V', 'W', 'X'],
    ['Y', 'Z', '1', '2', '3', '4'],
    ['5', '6', '7', '8', '9', '0'],
    ['SPACE', 'DELETE', 'CLEAR']
];
