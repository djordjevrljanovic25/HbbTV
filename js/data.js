
const movieItems = [
    {
        id: "maratonci",
        title: "Maratonci trče počasni krug",
        category: "comedy",
        director: "Slobodan Šijan",
        image: 'https://m.media-amazon.com/images/M/MV5BODViMmFmMmMtYTViNS00OGY3LTkwYzQtNzk5ZTVhNTZhZWZlXkEyXkFqcGc@._V1_.jpg',
        year: 1982,
        actors: [
            "Bogdan Diklić",
            "Danilo Bata Stojković",
            "Pavle Vuisić",
        ],
        description: {
            rs: "Crnohumorna priča o porodici pogrebnika Topalović i njihovim sukobima.",
            en: "A dark comedy about the Topalović family of undertakers and their conflicts.",
        },
        videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    {
        id: "ko-to-tamo-peva",
        title: "Ko to tamo peva",
        category: "comedy",
        director: "Slobodan Šijan",
        image: 'https://www.dnevno.hr/wp-content/uploads/2021/04/Tko-to-tamo-pjeva-1941.jpg',
        year: 1980,
        actors: [
            "Pavle Vuisić",
            "Dragan Nikolić",
            "Danilo Bata Stojković",
        ],
        description: {
            rs: "Putnici putuju autobusom ka Beogradu pred početak Drugog svetskog rata.",
            en: "Passengers travel by bus to Belgrade before World War II.",
        },
        videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    {
        id: "parada",
        title: "Parada",
        category: "drama",
        director: "Srđan Dragojević",
        image: 'https://havc.hr/file/poster/ovfkz64vtl53zgwhtvn3rgps92jvoum4.jpg',
        year: 2011,
        actors: [
            "Nikola Kojo",
            "Miloš Samolov",
            "Hristina Popović",
        ],
        description: {
            rs: "Priča o organizovanju prve gej parade u rsiji.",
            en: "A story about organizing the first pride parade in Serbia.",
        },
        videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    {
        id: "montevideo",
        title: "Montevideo, Bog te video!",
        category: "drama",
        director: "Dragan Bjelogrlić",
        image: 'https://upload.wikimedia.org/wikipedia/en/0/0a/Montevideo-Bog-te-video.jpg',
        year: 2010,
        actors: [
            "Miloš Biković",
            "Petar Strugar",
            "Viktor Savić",
        ],
        description: {
            rs: "Priča o reprezentaciji Jugoslavije na SP 1930.",
            en: "Story of Yugoslavia’s national team at the 1930 World Cup.",
        },
        videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    {
        id: "lajanje_na_zvezde",
        title: "Lajanje na zvezde",
        category: "drama",
        director: "Zdravko Šotra",
        image: "https://upload.wikimedia.org/wikipedia/sr/2/2d/Lajanje_na_Zvezde_%281998%29.jpg",
        year: 1998,
        actors: [
            "Dragan Bjelogrlić",
            "Vesna Trivalić",
            "Branislav Lečić"
        ],
        description: {
            rs: "Priča o mladima u malom gradu i njihovim životnim izazovima.",
            en: "Story about youth in a small town and their life challenges."
        },
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
    },
    {
        id: "tango_argentino",
        title: "Tango Argentino",
        category: "romance",
        director: "Goran Paskaljević",
        image: "https://m.media-amazon.com/images/M/MV5BY2ViZTM1NmQtM2NkMy00YWMxLTk0ODMtODNhZjE3Njk0OTljXkEyXkFqcGc@._V1_.jpg",
        year: 1992,
        actors: [
            "Branka Katić",
            "Miki Manojlović",
            "Slobodan Aligrudić"
        ],
        description: {
            rs: "Ljubavna drama smještena u Beogradu tokom ranih 90-ih.",
            en: "A romantic drama set in Belgrade during the early 90s."
        },
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
    },

];

const seriesItems = [
    {
        id: "senke-nad-balkanom",
        title: "Senke nad Balkanom",
        category: "drama",
        creator: "Dragan Bjelogrlić",
        image: 'https://m.media-amazon.com/images/M/MV5BYzMwMTY3NzktNGE0NC00MjJiLWIyNzMtNGY2MDU5ZTgyMDAyXkEyXkFqcGc@._V1_.jpg',
        year: 2017,
        actors: [
            "Dragan Bjelogrlić",
            "Andrija Kuzmanović",
            "Marija Bergam",
        ],
        description: {
            rs: "Kriminalistička drama između dva rata.",
            en: "Crime drama set between the two World Wars.",
        },
        videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    {
        id: "vratice-se-rode",
        title: "Vratiće se rode",
        category: "drama",
        creator: "Goran Gajić",
        image: 'https://upload.wikimedia.org/wikipedia/hr/b/b4/DVD_Vrati%C4%87e_se_rode.jpg',
        year: 2007,
        actors: [
            "Dragan Bjelogrlić",
            "Nikola Kojo",
            "Nebojša Glogovac",
        ],
        description: {
            rs: "Dva prijatelja pokušavaju da se snađu u kriminalu.",
            en: "Two friends navigate the criminal world.",
        },
        videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    {
        id: "juzni-vetar",
        title: "Južni vetar",
        category: "action",
        creator: "Miloš Avramović",
        image: 'https://m.media-amazon.com/images/M/MV5BYzA5YjgwYzktZDE3YS00YTI2LWFiMmUtMGEzMzhhMjQ0NGU3XkEyXkFqcGc@._V1_.jpg',
        year: 2020,
        actors: [
            "Miloš Biković",
            "Miodrag Radonjić",
            "Predrag Bjelac",
        ],
        description: {
            rs: "Priča o beogradskom podzemlju.",
            en: "Story about the Belgrade underworld.",
        },
        videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    {
        id: "porodicno-blago",
        title: "Porodično blago",
        category: "comedy",
        creator: "Siniša Pavić",
        image: 'https://upload.wikimedia.org/wikipedia/sr/thumb/b/b7/Porodicno_blago.JPG/250px-Porodicno_blago.JPG',
        year: 1998,
        actors: [
            "Boris Komnenić",
            "Milan Gutović",
            "Branka Katić",
        ],
        description: {
            rs: "Humoristička priča o porodici.",
            en: "A comedy about family life.",
        },
        videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    {
        id: "kosti",
        title: "Kosti",
        category: "drama",
        director: "Nikola Pejaković",
        image: "https://m.media-amazon.com/images/M/MV5BN2NmZTk5NTItZTYyYy00OTZhLTgxYjEtYzhmNDc1NzJhZGQ5XkEyXkFqcGc@._V1_.jpg",
        year: 2018,
        actors: [
            "Nikola Pejaković",
            "Jovana Stojiljković",
            "Vuk Kostić"
        ],
        description: {
            rs: "Kriminalistička drama koja prati istragu misterioznih ubistava.",
            en: "Crime drama following the investigation of mysterious murders."
        },
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
    },
    {
        id: "meso",
        title: "Meso",
        category: "thriller",
        director: "Nikola Pejaković",
        image: "https://m.media-amazon.com/images/M/MV5BOGUzMzdhY2ItNWRlOC00MGYyLTgyZWMtOGRlNDAzYzE2OWFkXkEyXkFqcGc@._V1_.jpg",
        year: 2020,
        actors: [
            "Nikola Pejaković",
            "Milena Radulović",
            "Marko Janketić"
        ],
        description: {
            rs: "Napeta serija o mafijaškim sukobima i moralnim dilemama glavnih likova.",
            en: "Intense series about mafia conflicts and moral dilemmas of the main characters."
        },
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
    }
];


const menuCategories = [
    {
        title: { rs: "Svi filmovi", en: " All Movies" },
        query: "filmovi",
        items: movieItems,
    },
    {
        title: { rs: "Sve Serije", en: "All Series" },
        query: "serije",
        items: seriesItems,
    },
];
