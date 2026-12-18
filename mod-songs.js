/**
 * Juegos que se agregan a la PS3 con mods, además de los discos originales de songs.js:
 * - Just Dance 2019 a 2022: cada uno es un juego aparte.
 * - Just Dance Unlimited: cada lista que se instala desde el disco de soporte es un "juego".
 * El listado sale de los archivos de cada mod; años y portadas, de justdance.fandom.com,
 * y las descripciones y fallos conocidos, de just-dance-mod.fandom.com.
 *
 * listName: lista de Unlimited a instalar desde el disco de soporte
 * variant : rutina distinta de la clásica (Alternativa, Mashup, Fan, VIP...)
 * noVideo : el mod no trae el video de la canción
 * repeated: figura dos veces en la misma lista
 * note    : detalle o fallo conocido de la canción en el mod
 */

GAMES_DATA.push(...[
  {
    "id": "jd2019",
    "mod": true,
    "shortName": "MOD JD 2019",
    "title": "MOD: Just Dance 2019",
    "accent": "#d9138a",
    "accent2": "#00c2c7",
    "ytTitle": "Just Dance 2019",
    "releaseNote": "Mod de Just Dance 2018",
    "ps3Summary": "Mod hecho por Just Antonio (también conocido como Lova) sobre Just Dance 2018, el último disco oficial de la consola. Lleva las canciones de Just Dance 2019 a la PS3.",
    "unlockGuide": "Es un trabajo de fans, sin soporte de Ubisoft, y necesita una PS3 modificada (HEN o CFW).",
    "songs": [
      {
        "title": "A Little Party Never Killed Nobody (All We Got)",
        "artist": "Fergie ft. Q-Tip, GoonRock",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/dc/Littleparty_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022221316"
      },
      {
        "title": "A Little Party Never Killed Nobody (All We Got)",
        "artist": "Fergie ft. Q-Tip, GoonRock",
        "year": 2013,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/dc/Littleparty_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022221316"
      },
      {
        "title": "Adeyyo",
        "artist": "Ece Seçkin",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/af/Adeyyo_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181023044136"
      },
      {
        "title": "Bang Bang Bang",
        "artist": "BIGBANG",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f5/Bang2019_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200129191011"
      },
      {
        "title": "Bang Bang Bang",
        "artist": "BIGBANG",
        "year": 2015,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f5/Bang2019_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200129191011"
      },
      {
        "title": "Boogiesaurus",
        "artist": "A. Caveman & The Backseats",
        "year": 2003,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d1/Jurassickids_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022223039"
      },
      {
        "title": "Bum Bum Tam Tam",
        "artist": "Mc Fioti, Future, J Balvin, Stefflon Don, Juan Magan",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/da/Bumbumtamtam_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181009190519"
      },
      {
        "title": "Bum Bum Tam Tam",
        "artist": "Mc Fioti, Future, J Balvin, Stefflon Don, Juan Magan",
        "year": 2017,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/da/Bumbumtamtam_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181009190519"
      },
      {
        "title": "Calypso",
        "artist": "Luis Fonsi ft. Stefflon Don",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/67/CalypsoFAN_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20210406152559"
      },
      {
        "title": "Cosmic Party",
        "artist": "Equinox Stars",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0b/Spacegirlkids_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181023011710"
      },
      {
        "title": "DDU-DU DDU-DU",
        "artist": "BLACKPINK",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/79/Ddudu_jd2019_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230416115713"
      },
      {
        "title": "Familiar",
        "artist": "Liam Payne & J Balvin",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/76/Familiar_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022221321"
      },
      {
        "title": "Finesse (Remix)",
        "artist": "Bruno Mars ft. Cardi B",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/69/Finesse_jd2019_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200129201833"
      },
      {
        "title": "Finesse (Remix)",
        "artist": "Bruno Mars ft. Cardi B",
        "year": 2018,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/69/Finesse_jd2019_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200129201833"
      },
      {
        "title": "Fire",
        "artist": "LLP ft. Mike Diamondz",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5c/Fire_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022221001"
      },
      {
        "title": "Friendly Phantom",
        "artist": "Halloween Thrills",
        "year": 1996,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d5/Ghostkids_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211211192659"
      },
      {
        "title": "Havana",
        "artist": "Camila Cabello",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/cc/Havana_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200129190708"
      },
      {
        "title": "Havana",
        "artist": "Camila Cabello",
        "year": 2017,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/cc/Havana_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200129190708"
      },
      {
        "title": "I Feel It Coming",
        "artist": "The Weeknd ft. Daft Punk",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/39/Ifeelitcoming_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022215401"
      },
      {
        "title": "I'm Still Standing",
        "artist": "Top Culture",
        "coverOf": "Elton John",
        "year": 1983,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/29/Imstillstanding_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022220332"
      },
      {
        "title": "Irish Meadow Dance",
        "artist": "O'Callaghan's Orchestra",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c8/Saintpatrick_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208083509"
      },
      {
        "title": "Jingle Bells",
        "artist": "Santa Clones",
        "year": 1857,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/29/Merrychristmaskids_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022234655"
      },
      {
        "title": "Mad Love",
        "artist": "Sean Paul, David Guetta ft. Becky G",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1a/Madlove_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022232354"
      },
      {
        "title": "Mad Love",
        "artist": "Sean Paul, David Guetta ft. Becky G",
        "year": 2018,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1a/Madlove_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022232354"
      },
      {
        "title": "Mama Mia",
        "artist": "Mayra Verónica",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5f/Mamamia_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181117142743"
      },
      {
        "title": "Mi Mi Mi",
        "artist": "Hit The Electro Beat",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bb/Mimimi_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022225825"
      },
      {
        "title": "Mi Mi Mi",
        "artist": "Hit The Electro Beat",
        "year": 2013,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bb/Mimimi_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022225825"
      },
      {
        "title": "Milosc W Zakopanem",
        "artist": "Slawomir",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/2b/Miloscw_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022231525"
      },
      {
        "title": "Monsters Of Jazz",
        "artist": "Groove Century",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/48/Monstersacademykids_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022235441"
      },
      {
        "title": "Narco",
        "artist": "Blasterjaxx & Timmy Trumpet",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/ad/Narco_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022220416"
      },
      {
        "title": "New Reality",
        "artist": "Gigi Rowe",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a7/NewRealityVIP_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20190313011832"
      },
      {
        "title": "New Rules",
        "artist": "Dua Lipa",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8f/Newrules_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181005180733"
      },
      {
        "title": "New Rules",
        "artist": "Dua Lipa",
        "year": 2017,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8f/Newrules_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181005180733"
      },
      {
        "title": "New World",
        "artist": "Krewella, Yellow Claw ft. Vava",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/ca/Newworld_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20180821090038"
      },
      {
        "title": "Nice For What",
        "artist": "Drake",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/ff/Niceforwhat_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240604175903"
      },
      {
        "title": "No Tears Left To Cry",
        "artist": "Ariana Grande",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e0/Notearsleft_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022215940"
      },
      {
        "title": "Not Your Ordinary",
        "artist": "Stella Mwangi",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1f/Notyourordinary_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181023044454"
      },
      {
        "title": "Obsesión",
        "artist": "Aventura",
        "year": 2002,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0e/Obsessionretake_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181023044629"
      },
      {
        "title": "OMG",
        "artist": "Arash ft. Snoop Dogg",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f7/Omg_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022225029"
      },
      {
        "title": "OMG",
        "artist": "Arash ft. Snoop Dogg",
        "year": 2016,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f7/Omg_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022225029"
      },
      {
        "title": "One Kiss",
        "artist": "Calvin Harris, Dua Lipa",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e4/Onekiss_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022223945"
      },
      {
        "title": "Pac-Man",
        "artist": "Dancing Bros.",
        "year": 1980,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/98/Pacman_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022232832"
      },
      {
        "title": "Rave In The Grave",
        "artist": "AronChupa ft. Little Sis Nora",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/07/Ravein_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022232923"
      },
      {
        "title": "Rhythm Of The Night",
        "artist": "Ultraclub 90",
        "year": 1993,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/57/Rhythm_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022232955"
      },
      {
        "title": "Sangria Wine",
        "artist": "Pharrell Williams x Camila Cabello",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/fc/Sangriawine_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022233118"
      },
      {
        "title": "Shaky Shaky",
        "artist": "Daddy Yankee",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/86/Shaky_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022233148"
      },
      {
        "title": "Shinobi Cat",
        "artist": "Glorious Black Belts",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/42/Ninjakids_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181023002014"
      },
      {
        "title": "Sugar",
        "artist": "Maroon 5",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5d/Sugar_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022233500"
      },
      {
        "title": "Sweet Little Unforgettable Thing",
        "artist": "Bea Miller",
        "previewTitle": "S.L.U.T.",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/76/Sweetlittle_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181129165931"
      },
      {
        "title": "Sweet Sensation",
        "artist": "Flo Rida",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/07/Sweetsensation_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022233423"
      },
      {
        "title": "Tales Of The Desert",
        "artist": "Persian Nights",
        "year": 2008,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/07/Theexplorerkids_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181023012654"
      },
      {
        "title": "TOY",
        "artist": "Netta",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/82/Toy_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181023044731"
      },
      {
        "title": "Un Poco Loco",
        "artist": "Disney's Coco",
        "previewArtist": "Anthony Gonzalez",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/20/Pocoloco_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022233357"
      },
      {
        "title": "Water Me",
        "artist": "Lizzo",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/ab/Waterme_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022221517"
      },
      {
        "title": "Water Me",
        "artist": "Lizzo",
        "year": 2017,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/ab/Waterme_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022221517"
      },
      {
        "title": "Where Are You Now?",
        "artist": "Lady Leshurr ft. Wiley",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/ce/Whereareyou_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181023044907"
      },
      {
        "title": "Where Are You Now?",
        "artist": "Lady Leshurr ft. Wiley",
        "year": 2016,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/ce/Whereareyou_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181023044907"
      },
      {
        "title": "Work Work",
        "artist": "Britney Spears",
        "previewTitle": "Work Bitch",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/07/Workwork_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181009192755"
      },
      {
        "title": "Work Work",
        "artist": "Britney Spears",
        "previewTitle": "Work Bitch",
        "year": 2013,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/07/Workwork_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181009192755"
      },
      {
        "title": "Ça Plane Pour Moi",
        "artist": "Bob Platine",
        "year": 1977,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/35/Caplane_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181022221014"
      }
    ]
  },
  {
    "id": "jd2020",
    "mod": true,
    "shortName": "MOD JD 2020",
    "title": "MOD: Just Dance 2020",
    "accent": "#6a2cd9",
    "accent2": "#ff5fa2",
    "ytTitle": "Just Dance 2020",
    "releaseNote": "Mod de Just Dance 2018",
    "ps3Summary": "Mod hecho por Just Antonio (también conocido como Lova) sobre Just Dance 2018, el último disco oficial de la consola. Lleva las canciones de Just Dance 2020 a la PS3. Salió el 5 de noviembre de 2019.",
    "unlockGuide": "Es un trabajo de fans, sin soporte de Ubisoft, y necesita una PS3 modificada (HEN o CFW).",
    "songs": [
      {
        "title": "365",
        "artist": "Zedd & Katy Perry",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f9/365_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103205753"
      },
      {
        "title": "7 rings",
        "artist": "Ariana Grande",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f0/7rings_jd2020_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628060727"
      },
      {
        "title": "7 rings",
        "artist": "Ariana Grande",
        "year": 2019,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f0/7rings_jd2020_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628060727"
      },
      {
        "title": "Baby Shark",
        "artist": "Pinkfong",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b8/Babyshark_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103205757"
      },
      {
        "title": "Bad Boy",
        "artist": "Riton & Kah-Lo",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/cf/Badboy_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103205759"
      },
      {
        "title": "Bad Guy",
        "artist": "Billie Eilish",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d4/Badguy_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103205802"
      },
      {
        "title": "Bangarang",
        "artist": "Skrillex ft. Sirah",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d5/Bangarang_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20191031042700"
      },
      {
        "title": "Bangarang",
        "artist": "Skrillex ft. Sirah",
        "year": 2011,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d5/Bangarang_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20191031042700"
      },
      {
        "title": "Bassa Sababa",
        "artist": "Netta",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/cc/Bassasababa_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210105"
      },
      {
        "title": "Con Altura",
        "artist": "ROSALÍA & J Balvin ft. El Guincho",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/60/Conaltura_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210111"
      },
      {
        "title": "Con Calma",
        "artist": "Daddy Yankee ft. Snow",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/60/Concalma_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210114"
      },
      {
        "title": "Everybody (Backstreet's Back)",
        "artist": "Millennium Alert",
        "year": 1997,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/35/Everybody_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210301"
      },
      {
        "title": "FANCY",
        "artist": "TWICE",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d0/Fancytwice_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210118"
      },
      {
        "title": "Fancy Footwork",
        "artist": "Chromeo",
        "year": 2007,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/24/Footwork_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210120"
      },
      {
        "title": "Fit But You Know It",
        "artist": "The Streets",
        "year": 2004,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1f/Fitbutyouknow_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210119"
      },
      {
        "title": "Freeze Please",
        "artist": "The Just Dance School",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/21/Freezekids_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210244"
      },
      {
        "title": "Get Busy",
        "artist": "KOYOTIE",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/aa/Getbusy_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210246"
      },
      {
        "title": "God Is A Woman",
        "artist": "Ariana Grande",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/35/Godisawoman_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210250"
      },
      {
        "title": "God Is A Woman",
        "artist": "Ariana Grande",
        "year": 2018,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/35/Godisawoman_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210250"
      },
      {
        "title": "Happy Birthday",
        "artist": "Top Culture",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/ac/Birthdaykids_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210109"
      },
      {
        "title": "High Hopes",
        "artist": "Panic! At The Disco",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7f/Highhopes_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210251"
      },
      {
        "title": "I Am The Best",
        "artist": "2NE1",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/28/Iamthebest_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20191023081404"
      },
      {
        "title": "I Am The Best",
        "artist": "2NE1",
        "year": 2011,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/28/Iamthebest_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20191023081404"
      },
      {
        "title": "I Don't Care",
        "artist": "Ed Sheeran & Justin Bieber",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/80/Idontcare_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210255"
      },
      {
        "title": "I Like It",
        "artist": "Cardi B, Bad Bunny & J Balvin",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d7/Ilikeit_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210257"
      },
      {
        "title": "Infernal Galop (Can-Can)",
        "artist": "The Just Dance Orchestra",
        "year": 1858,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bd/Cancan_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210110"
      },
      {
        "title": "Jungle Dances",
        "artist": "The Sunlight Shakers",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d0/Adventurerkids_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103205754"
      },
      {
        "title": "Just An Illusion",
        "artist": "Equinox Stars",
        "year": 1982,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f4/Justanillusion_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210258"
      },
      {
        "title": "Keep In Touch",
        "artist": "JD McCrary",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/46/Keepintouch_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210300"
      },
      {
        "title": "Kill This Love",
        "artist": "BLACKPINK",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e5/Killthislove_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210445"
      },
      {
        "title": "Kill This Love",
        "artist": "BLACKPINK",
        "year": 2019,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e5/Killthislove_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210445"
      },
      {
        "title": "Kitchen Kittens",
        "artist": "Cooking Meow Meow",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/53/Chefkids_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210110"
      },
      {
        "title": "Le Bal Masqué",
        "artist": "Dr. Creole",
        "year": 1984,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7f/Balmasque_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103205804"
      },
      {
        "title": "MA ITU",
        "artist": "Stella Mwangi",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/05/Maitu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210447"
      },
      {
        "title": "Magical Morning",
        "artist": "The Just Dance Orchestra",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8e/Wizardkids_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210759"
      },
      {
        "title": "Mini Yo School",
        "artist": "Dancing Bros.",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/69/Schoolyardkids_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210451"
      },
      {
        "title": "My Friend The Dragon",
        "artist": "The Just Dance Orchestra",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/56/Medievalkids_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210448"
      },
      {
        "title": "My New Swag",
        "artist": "VAVA ft. Ty. & Nina Wang",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/40/Swag_jd2020_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210607"
      },
      {
        "title": "Old Town Road (Remix)",
        "artist": "Lil Nas X ft. Billy Ray Cyrus",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/32/Oldtownroad_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240621171445"
      },
      {
        "title": "Old Town Road (Remix)",
        "artist": "Lil Nas X ft. Billy Ray Cyrus",
        "year": 2019,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/32/Oldtownroad_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240621171445"
      },
      {
        "title": "Policeman",
        "artist": "Eva Simons ft. Konshens",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/ac/Policeman_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210450"
      },
      {
        "title": "Rain Over Me",
        "artist": "Pitbull ft. Marc Anthony",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/fe/Rainoverme_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210451"
      },
      {
        "title": "Rain Over Me",
        "artist": "Pitbull ft. Marc Anthony",
        "year": 2011,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/fe/Rainoverme_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210451"
      },
      {
        "title": "Skibidi",
        "artist": "Little Big",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0e/Skibidi_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210604"
      },
      {
        "title": "Soy Yo",
        "artist": "Bomba Estéreo",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/74/Soyyo_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210604"
      },
      {
        "title": "Soy Yo",
        "artist": "Bomba Estéreo",
        "year": 2015,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/74/Soyyo_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210604"
      },
      {
        "title": "Stop Movin'",
        "artist": "Royal Republic",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1e/Stopmovin_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210606"
      },
      {
        "title": "Sushi",
        "artist": "Merk & Kremont",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/ae/Sushii_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210606"
      },
      {
        "title": "Sushi",
        "artist": "Merk & Kremont",
        "year": 2018,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/ae/Sushii_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210606"
      },
      {
        "title": "Só Depois Do Carnaval",
        "artist": "Lexa",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f4/Docarnaval_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20191031042342"
      },
      {
        "title": "Taki Taki",
        "artist": "DJ Snake ft. Selena Gomez, Ozuna, Cardi B",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8a/Takitaki_jd2020_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210609"
      },
      {
        "title": "Taki Taki",
        "artist": "DJ Snake ft. Selena Gomez, Ozuna, Cardi B",
        "year": 2018,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8a/Takitaki_jd2020_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210609"
      },
      {
        "title": "Talk",
        "artist": "Khalid",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6d/Talk_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210612"
      },
      {
        "title": "Talk",
        "artist": "Khalid",
        "year": 2019,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6d/Talk_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210612"
      },
      {
        "title": "Tel Aviv",
        "artist": "Omer Adam ft. Arisa",
        "previewTitle": "תל אביב",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6b/Telaviv_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210749"
      },
      {
        "title": "The Frog Concert",
        "artist": "Groove Century",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f8/Bandmasterkids_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103205805"
      },
      {
        "title": "The Time (Dirty Bit)",
        "artist": "Black Eyed Peas",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/14/Thetime_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210753"
      },
      {
        "title": "The Time (Dirty Bit)",
        "artist": "Black Eyed Peas",
        "year": 2010,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/14/Thetime_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210753"
      },
      {
        "title": "Ugly Beauty",
        "artist": "Jolin Tsai",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/33/Uglybeauty_jd2020_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210757"
      },
      {
        "title": "Vodovorot",
        "artist": "XS Project",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b7/Vodovorot_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103210758"
      }
    ]
  },
  {
    "id": "jd2021",
    "mod": true,
    "shortName": "MOD JD 2021",
    "title": "MOD: Just Dance 2021",
    "accent": "#ff4d00",
    "accent2": "#8a2be2",
    "ytTitle": "Just Dance 2021",
    "releaseNote": "Mod de Just Dance 2018",
    "ps3Summary": "Mod hecho por Just Antonio (también conocido como Lova) sobre Just Dance 2018, el último disco oficial de la consola. Lleva las canciones de Just Dance 2021 a la PS3.",
    "unlockGuide": "Es un trabajo de fans, sin soporte de Ubisoft, y necesita una PS3 modificada (HEN o CFW).",
    "songs": [
      {
        "title": "Adore You",
        "artist": "Harry Styles",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/db/AdoreYou_Cover_Generic.jpg/revision/latest/scale-to-width-down/400?cb=20210912070224"
      },
      {
        "title": "Alexandrie Alexandra",
        "artist": "Claude François",
        "year": 1977,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8e/Alexandrie_Cover_Generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105133833"
      },
      {
        "title": "all the good girls go to hell",
        "artist": "Billie Eilish",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7f/AllTheGoodGirls_Cover_Generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105133931"
      },
      {
        "title": "Bailando",
        "artist": "Paradisio ft. Dj Patrick Samoy",
        "year": 1996,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/49/Bailando1997_Cover_Generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105134142"
      },
      {
        "title": "Blinding Lights",
        "artist": "The Weeknd",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/33/BlindingLights_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105170939"
      },
      {
        "title": "Blinding Lights",
        "artist": "The Weeknd",
        "year": 2019,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/33/BlindingLights_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105170939"
      },
      {
        "title": "Boy, You Can Keep It",
        "artist": "Alex Newell",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/44/BoyYouCan_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105140333"
      },
      {
        "title": "Buscando",
        "artist": "GTA & Jenn Morel",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e4/Buscando_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105153314"
      },
      {
        "title": "Buscando",
        "artist": "GTA & Jenn Morel",
        "year": 2018,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e4/Buscando_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105153314"
      },
      {
        "title": "Dance Monkey",
        "artist": "Tones And I",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0a/DanceMonkey_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20260326032053"
      },
      {
        "title": "Dance Of The Mirlitons",
        "artist": "The Just Dance Orchestra",
        "year": 1892,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/83/BalletKids_Cover_Generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105134259"
      },
      {
        "title": "Dibby Dibby Sound",
        "artist": "DJ Fresh & Jay Fay ft. Ms Dynamite",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d4/DibbyDibby_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105151611"
      },
      {
        "title": "Don't Start Now",
        "artist": "Dua Lipa",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/fe/DontStart_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105163645"
      },
      {
        "title": "Don't Start Now",
        "artist": "Dua Lipa",
        "year": 2019,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/fe/DontStart_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105163645"
      },
      {
        "title": "Feel Special",
        "artist": "TWICE",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1e/Feelspecial_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105152654"
      },
      {
        "title": "Feel Special",
        "artist": "TWICE",
        "year": 2019,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1e/Feelspecial_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105152654"
      },
      {
        "title": "Flying Carpet",
        "artist": "Persian Nights",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f4/CarpetKids_Cover_Generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105152903"
      },
      {
        "title": "Georgia",
        "artist": "Tiggs Da Author",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a3/Georgia_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105151203"
      },
      {
        "title": "Get Get Down",
        "artist": "Paul Johnson",
        "year": 1999,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/34/Getgetdown_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105163801"
      },
      {
        "title": "Get On The Fire Truck",
        "artist": "The Step Brigade",
        "year": 2005,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3b/Firemenkids_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105164401"
      },
      {
        "title": "Habibi Yaeni",
        "artist": "ORGONITE",
        "year": 2016,
        "unlockType": "base"
      },
      {
        "title": "Habibi Yaeni",
        "artist": "ORGONITE",
        "year": 2016,
        "unlockType": "base",
        "variant": "Alternativa"
      },
      {
        "title": "Heat Seeker",
        "artist": "DREAMERS",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/05/Heatseeker_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105153600"
      },
      {
        "title": "Here Comes The Spy",
        "artist": "The Step Brigade",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6a/Spykids_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105201851"
      },
      {
        "title": "Ice Cream",
        "artist": "BLACKPINK x Selena Gomez",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/10/Sorbet_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201030014452"
      },
      {
        "title": "In The Navy",
        "artist": "Village People",
        "year": 1979,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/aa/InTheNavy_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20201105142208"
      },
      {
        "title": "Joone Khodet",
        "artist": "Black Cats",
        "year": 2006,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/11/Joone_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105163849"
      },
      {
        "title": "Juice",
        "artist": "Lizzo",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c6/Juice_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105150457"
      },
      {
        "title": "Juice",
        "artist": "Lizzo",
        "year": 2019,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c6/Juice_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105150457"
      },
      {
        "title": "Kick It",
        "artist": "NCT 127",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e9/Kickit_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105144603"
      },
      {
        "title": "Kick It",
        "artist": "NCT 127",
        "year": 2020,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e9/Kickit_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105144603"
      },
      {
        "title": "Kulikitaka",
        "artist": "Toño Rosario",
        "year": 2003,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b1/Kuliki_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201028072250"
      },
      {
        "title": "Lacrimosa",
        "artist": "Apashe",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/2b/Lacrimosa_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105164112"
      },
      {
        "title": "Let's Save Our Planet",
        "artist": "The Sunlight Shakers",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9c/Ecolokids_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105152904"
      },
      {
        "title": "Magenta Riddim",
        "artist": "DJ Snake",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d6/Magenta_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105144241"
      },
      {
        "title": "Paca Dance",
        "artist": "The Just Dance Band",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9a/Pacadance_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105155813"
      },
      {
        "title": "Que Tire Pa Lante",
        "artist": "Daddy Yankee",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1c/Quetirepalante_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201028054118"
      },
      {
        "title": "Rain On Me",
        "artist": "Lady Gaga & Ariana Grande",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/73/Rainonme_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105144953"
      },
      {
        "title": "Rare",
        "artist": "Selena Gomez",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d7/Rare_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105143717"
      },
      {
        "title": "Rare",
        "artist": "Selena Gomez",
        "year": 2020,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d7/Rare_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105143717"
      },
      {
        "title": "Rock 'n Roll Princess",
        "artist": "Fast Forward Highway",
        "year": 2008,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/67/BadAssPrincessKids_Cover_Generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105134020"
      },
      {
        "title": "Runaway (U & I)",
        "artist": "Galantis",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/94/Runaway_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105143901"
      },
      {
        "title": "Samba de Janeiro",
        "artist": "Bellini",
        "year": 1997,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/09/Sambadejaneiro_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105152026"
      },
      {
        "title": "Samba de Janeiro",
        "artist": "Bellini",
        "year": 1997,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/09/Sambadejaneiro_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105152026"
      },
      {
        "title": "Say So",
        "artist": "Doja Cat",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/22/Sayso_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105144032"
      },
      {
        "title": "Señorita",
        "artist": "Shawn Mendes & Camila Cabello",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e6/Senorita_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105144717"
      },
      {
        "title": "Space Cat",
        "artist": "Equinox Stars",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/50/Chasmonautekids_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105163955"
      },
      {
        "title": "Temperature",
        "artist": "Sean Paul",
        "year": 2005,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c9/Temperature_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105151954"
      },
      {
        "title": "Temperature",
        "artist": "Sean Paul",
        "year": 2005,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c9/Temperature_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105151954"
      },
      {
        "title": "The Color Lab",
        "artist": "Dancing Bros.",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/05/Bubbleskids_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105143610"
      },
      {
        "title": "The Other Side (from Trolls World Tour)",
        "artist": "SZA & Justin Timberlake",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7d/Othersidesza_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105144134"
      },
      {
        "title": "The Weekend",
        "artist": "Michael Gray",
        "year": 2004,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e3/Theweekend_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20210331113600"
      },
      {
        "title": "Till The World Ends",
        "artist": "Britney Spears",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d5/Tilltheworldends_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20250703095155"
      },
      {
        "title": "Till The World Ends",
        "artist": "Britney Spears",
        "year": 2011,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d5/Tilltheworldends_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20250703095155"
      },
      {
        "title": "UNO",
        "artist": "Little Big",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/33/Uno_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20250703095052"
      },
      {
        "title": "Volar",
        "artist": "Lele Pons ft. Susan Diaz and Victor Cardenas",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3a/Volar_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105145846"
      },
      {
        "title": "Without Me",
        "artist": "Eminem",
        "year": 2002,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/51/Withoutme_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200910184807"
      },
      {
        "title": "Without Me",
        "artist": "Eminem",
        "year": 2002,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/51/Withoutme_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200910184807"
      },
      {
        "title": "YO LE LLEGO",
        "artist": "J Balvin, Bad Bunny",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7a/Yolellego_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20201022185446"
      },
      {
        "title": "You've Got A Friend In Me",
        "artist": "Disney•Pixar's Toy Story",
        "previewArtist": "Randy Newman",
        "year": 1995,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/43/Friendinme_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105151059"
      },
      {
        "title": "Zenit",
        "artist": "ONUKA",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/4d/Zenit_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105142850"
      }
    ]
  },
  {
    "id": "jd2022",
    "mod": true,
    "shortName": "MOD JD 2022",
    "title": "MOD: Just Dance 2022",
    "accent": "#e0004d",
    "accent2": "#00a3ff",
    "ytTitle": "Just Dance 2022",
    "releaseNote": "Mod de Just Dance 2018",
    "ps3Summary": "Mod hecho por Just Antonio (también conocido como Lova) sobre Just Dance 2018, el último disco oficial de la consola. Lleva las canciones de Just Dance 2022 a la PS3. El siguiente, Just Dance 2023, se canceló antes de la versión final por quejas sobre el puntaje.",
    "unlockGuide": "Es un trabajo de fans, sin soporte de Ubisoft, y necesita una PS3 modificada (HEN o CFW).",
    "songs": [
      {
        "title": "Baianá",
        "artist": "Bakermat",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/36/Baiana_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103230603"
      },
      {
        "title": "Believer",
        "artist": "Imagine Dragons",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d0/Believer_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20211007150200"
      },
      {
        "title": "Black Mamba",
        "artist": "aespa",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f4/Blackmamalt_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103233047"
      },
      {
        "title": "Black Mamba",
        "artist": "aespa",
        "year": 2020,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f4/Blackmamalt_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103233047"
      },
      {
        "title": "BOOMBAYAH",
        "artist": "BLACKPINK",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/29/Boombayahalt_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103233145"
      },
      {
        "title": "BOOMBAYAH",
        "artist": "BLACKPINK",
        "year": 2016,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/29/Boombayahalt_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103233145"
      },
      {
        "title": "Boss Witch",
        "artist": "Skarlett Klaw",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/96/Bosswitch_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103230901"
      },
      {
        "title": "Build A B****",
        "artist": "Bella Poarch",
        "year": 2021,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/ad/Buildab_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103231946"
      },
      {
        "title": "Buttons",
        "artist": "The Pussycat Dolls ft. Snoop Dogg",
        "year": 2006,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/98/Buttons_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211104003558"
      },
      {
        "title": "Buttons",
        "artist": "The Pussycat Dolls ft. Snoop Dogg",
        "year": 2006,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/98/Buttons_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211104003558"
      },
      {
        "title": "Chacarron",
        "artist": "El Chombo",
        "year": 2005,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/18/Chacarron_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250703094845"
      },
      {
        "title": "Chandelier",
        "artist": "Sia",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f1/Chandelier_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103231015"
      },
      {
        "title": "Chandelier",
        "artist": "Sia",
        "year": 2014,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f1/Chandelier_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103231015"
      },
      {
        "title": "China",
        "artist": "Anuel AA, Daddy Yankee, Karol G ft. Ozuna, J Balvin",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/27/China_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20211007151449"
      },
      {
        "title": "China",
        "artist": "Anuel AA, Daddy Yankee, Karol G ft. Ozuna, J Balvin",
        "year": 2019,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/27/China_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20211007151449"
      },
      {
        "title": "Don't Go Yet",
        "artist": "Camila Cabello",
        "year": 2021,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/66/Dontgoyet_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211104002948"
      },
      {
        "title": "Flash Pose",
        "artist": "Pabllo Vittar ft. Charli XCX",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c1/Flashpose_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103234359"
      },
      {
        "title": "Freed From Desire",
        "artist": "GALA",
        "year": 1996,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/25/Freedfromdesire_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103234549"
      },
      {
        "title": "Funk",
        "artist": "Meghan Trainor",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/03/Funk_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103231850"
      },
      {
        "title": "GIRL LIKE ME",
        "artist": "Black Eyed Peas X Shakira",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d5/Girllikeme_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103231058"
      },
      {
        "title": "GIRL LIKE ME",
        "artist": "Black Eyed Peas X Shakira",
        "year": 2020,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d5/Girllikeme_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103231058"
      },
      {
        "title": "good 4 u",
        "artist": "Olivia Rodrigo",
        "year": 2021,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ea/Good4u_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250703094749"
      },
      {
        "title": "Happier Than Ever",
        "artist": "Billie Eilish",
        "year": 2021,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9a/Happierthanever_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103231202"
      },
      {
        "title": "Human",
        "artist": "Sevdaliza",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/92/Human_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103231441"
      },
      {
        "title": "I'm Outta Love",
        "artist": "Anastacia",
        "year": 2000,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b5/Imouttalove_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103233208"
      },
      {
        "title": "Jerusalema",
        "artist": "Master KG ft. Nomcebo Zikode",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c9/Jerusalema_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103235253"
      },
      {
        "title": "Jopping",
        "artist": "SuperM",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1d/Joppingalt_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103235518"
      },
      {
        "title": "Jopping",
        "artist": "SuperM",
        "year": 2019,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1d/Joppingalt_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103235518"
      },
      {
        "title": "Judas",
        "artist": "Lady Gaga",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/cd/Judas_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103231743"
      },
      {
        "title": "Last Friday Night (T.G.I.F.)",
        "artist": "Katy Perry",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/55/Tgif_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103231533"
      },
      {
        "title": "Level Up",
        "artist": "Ciara",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/af/Levelup_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103235744"
      },
      {
        "title": "Levitating",
        "artist": "Dua Lipa",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/49/Levitating_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20211007150637"
      },
      {
        "title": "Levitating",
        "artist": "Dua Lipa",
        "year": 2020,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/49/Levitating_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20211007150637"
      },
      {
        "title": "Love Story (Taylor's Version)",
        "artist": "Taylor Swift",
        "year": 2008,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9e/Lovestory_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103232800"
      },
      {
        "title": "Mood",
        "artist": "24kGoldn ft. iann dior",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bc/Mood_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211104000119"
      },
      {
        "title": "Mr. Blue Sky",
        "artist": "The Sunlight Shakers",
        "year": 1977,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6a/Mrbluesky_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211104000230"
      },
      {
        "title": "Nails, Hair, Hips, Heels",
        "artist": "Todrick Hall",
        "year": 2021,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c1/Nailshipsjd_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211104000428"
      },
      {
        "title": "Nails, Hair, Hips, Heels (Just Dance Version)",
        "artist": "Todrick Hall",
        "year": 2021,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c1/Nailshipsjd_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211104000428"
      },
      {
        "title": "POP/STARS",
        "artist": "K/DA, Madison Beer, (G)I-DLE ft. Jaira Burns",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d6/Popstars_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211104000549"
      },
      {
        "title": "Poster Girl",
        "artist": "Zara Larsson",
        "year": 2021,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/72/Siargo_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103232631"
      },
      {
        "title": "Rock Your Body",
        "artist": "Justin Timberlake",
        "year": 2002,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/75/Rockyourbody_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20211007151440"
      },
      {
        "title": "Run The World (Girls)",
        "artist": "Beyoncé",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ed/Whorun_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103231308"
      },
      {
        "title": "Run The World (Girls)",
        "artist": "Beyoncé",
        "year": 2011,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ed/Whorun_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103231308"
      },
      {
        "title": "Save Your Tears (Remix)",
        "artist": "The Weeknd & Ariana Grande",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b8/Saveyourtears_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103232321"
      },
      {
        "title": "Smalltown Boy",
        "artist": "Bronski Beat",
        "year": 1984,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b8/Smalltownboy_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103231215"
      },
      {
        "title": "Stop Drop Roll",
        "artist": "Ayo & Teo",
        "year": 2021,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5f/Stopdropandroll_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103232024"
      },
      {
        "title": "Sua Cara",
        "artist": "Major Lazer ft. Anitta & Pabllo Vittar",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b8/Suacara_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211104001413"
      },
      {
        "title": "Sua Cara",
        "artist": "Major Lazer ft. Anitta & Pabllo Vittar",
        "year": 2017,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b8/Suacara_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211104001413"
      },
      {
        "title": "Think About Things",
        "artist": "Daði Freyr",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7f/Thinkaboutthings_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103230325"
      },
      {
        "title": "You Can Dance",
        "artist": "Chilly Gonzales",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ed/Youcandance_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211104001742"
      },
      {
        "title": "You Make Me Feel (Mighty Real)",
        "artist": "Sylvester",
        "year": 1978,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/25/Mightyreal_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211104001844"
      }
    ]
  },
  {
    "id": "mod-jd1",
    "mod": true,
    "shortName": "MOD JD 1",
    "title": "MOD: Just Dance 1",
    "listName": "Just Dance 1",
    "ytTitle": "Just Dance",
    "accent": "#e6007e",
    "accent2": "#ffd000",
    "releaseNote": "Lista de Just Dance Unlimited",
    "ps3Summary": "Canciones del primer Just Dance (2009), un juego que no salió en PS3.",
    "unlockGuide": "Just Dance Unlimited para PS3 es un mod de Just Dance 2018 hecho por Just Antonio. Funciona sin internet y las listas se cambian instalando su paquete (PKG) desde el disco de soporte. Necesita una PS3 modificada (HEN o CFW).",
    "songs": [
      {
        "title": "Acceptable In The 80s",
        "artist": "Calvin Harris",
        "year": 2007,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c2/Acceptable_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200625164116"
      },
      {
        "title": "Cotton Eye Joe",
        "artist": "Rednex",
        "year": 1994,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b6/Cotton_jd1_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20150216021533"
      },
      {
        "title": "Eye of the Tiger",
        "artist": "Survivor",
        "year": 1982,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0b/Eyeofthetiger_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200625154613"
      },
      {
        "title": "Fame",
        "artist": "The Girly Team",
        "coverOf": "Irene Cara",
        "year": 1980,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/07/Fame_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250809065413"
      },
      {
        "title": "Girls Just Want To Have Fun",
        "artist": "Cyndi Lauper",
        "year": 1983,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/24/Girlsjustwant_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200626005554"
      },
      {
        "title": "Heart Of Glass",
        "artist": "Blondie",
        "year": 1978,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/72/Heartofglass_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250809193314"
      },
      {
        "title": "Hot N Cold (Chick Version)",
        "artist": "Katy Perry",
        "year": 2008,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/fc/Hotncold_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628160704"
      },
      {
        "title": "I Get Around",
        "artist": "The Beach Boys",
        "year": 1964,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/54/GetAround_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20150410133046"
      },
      {
        "title": "Le Freak",
        "artist": "Chic",
        "year": 1978,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/39/Lefreak_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200626115630"
      },
      {
        "title": "Louie Louie",
        "artist": "Iggy Pop",
        "year": 1993,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e5/Louie_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220401233055"
      },
      {
        "title": "Lump",
        "artist": "The Presidents of The United States of America",
        "year": 1995,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/74/Lump_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200626004336"
      },
      {
        "title": "Mashed Potato Time",
        "artist": "Dee Dee Sharp",
        "year": 1962,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/de/Potato_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628171014"
      },
      {
        "title": "Step By Step",
        "artist": "New Kids On The Block",
        "year": 1990,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/ce/StepByStep_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20150308143047"
      },
      {
        "title": "That's The Way (I Like It)",
        "artist": "KC & The Sunshine Band",
        "year": 1975,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/20/Thatstheway_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250809030240"
      },
      {
        "title": "U Can't Touch This",
        "artist": "Groove Century",
        "coverOf": "MC Hammer",
        "year": 1990,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/2f/CantTouchThis_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250829130853"
      },
      {
        "title": "Who Let the Dogs Out",
        "artist": "The Sunlight Shakers",
        "coverOf": "Baha Men",
        "year": 2000,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e8/DogsOut_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250809071306"
      },
      {
        "title": "Womanizer",
        "artist": "The Gym All-stars",
        "coverOf": "Britney Spears",
        "year": 2008,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d8/Womanizer_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220420195313"
      }
    ]
  },
  {
    "id": "mod-jd2",
    "mod": true,
    "shortName": "MOD JD 2",
    "title": "MOD: Just Dance 2",
    "listName": "Just Dance 2",
    "ytTitle": "Just Dance",
    "accent": "#7b2dff",
    "accent2": "#00d0ff",
    "releaseNote": "Lista de Just Dance Unlimited",
    "ps3Summary": "Canciones de Just Dance 2 (2010), un juego que no salió en PS3.",
    "unlockGuide": "Just Dance Unlimited para PS3 es un mod de Just Dance 2018 hecho por Just Antonio. Funciona sin internet y las listas se cambian instalando su paquete (PKG) desde el disco de soporte. Necesita una PS3 modificada (HEN o CFW).",
    "songs": [
      {
        "title": "A-Punk",
        "artist": "Vampire Weekend",
        "year": 2008,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/22/Apunk_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230304031046"
      },
      {
        "title": "American Boy",
        "artist": "Estelle ft. Kanye West",
        "year": 2008,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/df/AmericanBoy_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20170203223318"
      },
      {
        "title": "Baby Girl",
        "artist": "Reggaeton",
        "year": 2009,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/09/BabyGirl_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928061014"
      },
      {
        "title": "Barbie Girl",
        "artist": "Countdown Dee's Hit Explosion",
        "coverOf": "Aqua",
        "year": 1997,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f5/Barbiegirl_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624235635"
      },
      {
        "title": "Big Girl (You Are Beautiful)",
        "artist": "MIKA",
        "year": 2007,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/2d/Biggirl_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250809015723"
      },
      {
        "title": "Born To Be Wild",
        "artist": "Steppenwolf",
        "year": 1968,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/46/Borntobewild_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220908042329"
      },
      {
        "title": "Chicken Payback",
        "artist": "A Band of Bees",
        "previewArtist": "The Bees",
        "year": 2004,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/45/ChickenPayback_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20200910094637"
      },
      {
        "title": "Come On Eileen",
        "artist": "Dexy's Midnight Runners",
        "year": 1982,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/96/Comeon_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220317204645"
      },
      {
        "title": "Cosmic Girl",
        "artist": "Jamiroquai",
        "year": 1996,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/85/Cosmicgirl_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624203829"
      },
      {
        "title": "Crazy Christmas",
        "artist": "Santa Clones",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/26/Xmas_jd2_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20180729194714"
      },
      {
        "title": "Crying Blood",
        "artist": "V V Brown",
        "year": 2008,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e4/CryingBlood_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250717133027"
      },
      {
        "title": "D.A.N.C.E.",
        "artist": "Justice",
        "year": 2007,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f0/Dance_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220630165327",
        "note": "En este mod muestra los pictogramas de Come On Eileen."
      },
      {
        "title": "Dagomba",
        "artist": "Sorcerer",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5c/Dagomba_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20150308142213"
      },
      {
        "title": "Down By The RiverSide",
        "artist": "The Reverend Horatio Duncan & Amos Sweets",
        "year": 1918,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/59/Riverside_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628154925"
      },
      {
        "title": "Firework",
        "artist": "Katy Perry",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8a/Firework_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624131429",
        "note": "En este mod el puntaje está desincronizado."
      },
      {
        "title": "Funkytown",
        "artist": "Sweat Invaders",
        "coverOf": "Lipps Inc.",
        "year": 1979,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d9/Funkytown_jd2_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170716232859"
      },
      {
        "title": "Futebol Crazy",
        "artist": "The World Cup Girls",
        "year": 2006,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f5/Futebol_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250809014928"
      },
      {
        "title": "Girlfriend",
        "artist": "Avril Lavigne",
        "year": 2007,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1e/Girlfriend_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250829130422"
      },
      {
        "title": "Here Comes The Hotstepper",
        "artist": "The Hit Crew",
        "coverOf": "Ini Kamoze",
        "year": 1994,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c0/Hotstep_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200625225833"
      },
      {
        "title": "Hey Ya!",
        "artist": "Outkast",
        "year": 2003,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9f/HeyYa_jd2_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170716232900"
      },
      {
        "title": "Holiday",
        "artist": "The Hit Crew",
        "coverOf": "Madonna",
        "year": 1983,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/84/Holiday_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200626104238"
      },
      {
        "title": "Hot Stuff",
        "artist": "Donna Summer",
        "year": 1979,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/cd/HotStuff_jd2_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170716232901"
      },
      {
        "title": "I Want You Back",
        "artist": "The Jackson 5",
        "year": 1969,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/38/IWantYouBack_jd2_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170716233049"
      },
      {
        "title": "Idealistic",
        "artist": "Digitalism",
        "year": 2005,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bc/Idealistic_jd2_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170716232902"
      },
      {
        "title": "It's Not Unusual",
        "artist": "Tom Jones",
        "year": 1965,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e5/Unusual_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20210211155820"
      },
      {
        "title": "It's Raining Men",
        "artist": "The Weather Girls",
        "year": 1982,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/dd/Itsrainingmen_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200626033621"
      },
      {
        "title": "Jai Ho! (You Are My Destiny)",
        "artist": "A R Rahman and The Pussycat Dolls ft. Nicole Scherzinger",
        "year": 2008,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/ba/Jaiho_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624224133"
      },
      {
        "title": "Jump",
        "artist": "Studio Allstars",
        "coverOf": "Kris Kross",
        "year": 1992,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3b/Jump_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230425071944"
      },
      {
        "title": "Jungle Boogie",
        "artist": "Studio Musicians",
        "coverOf": "Kool & The Gang",
        "year": 1973,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/2d/JungleBoogie_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20201015093655"
      },
      {
        "title": "Katti Kalandal",
        "artist": "Bollywood",
        "previewArtist": "M.S. Viswanathan",
        "year": 2004,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d4/Bollywood_jd2_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170716233052"
      },
      {
        "title": "Kung Fu Fighting (Dave Ruffy / Mark Wallis Remix)",
        "artist": "Carl Douglas",
        "year": 1974,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8d/Kungfu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628130314"
      },
      {
        "title": "Mambo No. 5 (A Little Bit Of Monika)",
        "artist": "The Lemon Cubes",
        "coverOf": "Lou Bega",
        "year": 1999,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8e/Mambo5_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624233414"
      },
      {
        "title": "Monster Mash",
        "artist": "The Frighteners",
        "coverOf": "Bobby 'Boris' Pickett",
        "year": 1962,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c5/MonsterMash_jd2_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170716233052"
      },
      {
        "title": "Move Your Feet",
        "artist": "Junior Senior",
        "year": 2002,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d4/MoveYourFeet_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250806064933"
      },
      {
        "title": "Mugsy Baloney",
        "artist": "Charleston",
        "year": 2002,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/83/Mugsybaloney_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250809193943"
      },
      {
        "title": "Nine In The Afternoon",
        "artist": "Panic! At The Disco",
        "year": 2008,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/dd/Nineafternoon_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20150515071900"
      },
      {
        "title": "Professor Pumplestickle",
        "artist": "Nick Phoenix and Thomas Bergersen",
        "year": 2009,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f4/ProfesseurDLC_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200520022043"
      },
      {
        "title": "Proud Mary",
        "artist": "Ike & Tina Turner",
        "year": 1970,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e0/Proudmary_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191127071255"
      },
      {
        "title": "Pump Up The Volume",
        "artist": "M/A/R/R/S",
        "year": 1987,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e3/Pumpup_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200626011425"
      },
      {
        "title": "Rasputin",
        "artist": "Boney M.",
        "year": 1978,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/52/Rasputin_jd2_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170716233055"
      },
      {
        "title": "Rockafeller Skank",
        "artist": "Fatboy Slim",
        "year": 1998,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/31/Rockafeller_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20190323220038"
      },
      {
        "title": "Soul Bossa Nova",
        "artist": "Quincy Jones & His Orchestra",
        "year": 1962,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/4b/Soulbossanova_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191108011519"
      },
      {
        "title": "Sway (Quien Sera)",
        "artist": "Marine Band",
        "coverOf": "Dean Martin",
        "year": 2003,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8e/Sway_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250809071425"
      },
      {
        "title": "Take Me Out",
        "artist": "Franz Ferdinand",
        "year": 2004,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bb/TakeMeOut_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200625183128"
      },
      {
        "title": "That's Not My Name",
        "artist": "The Ting Tings",
        "year": 2008,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/94/ThatsNotMyName_JDU_Cover_Generic.jpg/revision/latest/scale-to-width-down/400?cb=20180719133018"
      },
      {
        "title": "TiK ToK",
        "artist": "Ke$ha",
        "year": 2009,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/63/Tiktok_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200707123242"
      },
      {
        "title": "Wake Me Up Before You Go-Go",
        "artist": "Wham!",
        "year": 1984,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f5/WakeMeUp_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624231859"
      },
      {
        "title": "Walk Like An Egyptian",
        "artist": "The Bangles",
        "year": 1986,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7c/Walklike_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624225317"
      },
      {
        "title": "When I Grow Up",
        "artist": "The Pussycat Dolls",
        "year": 2008,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a8/Whenigrowup_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211020190126"
      },
      {
        "title": "You Can't Hurry Love",
        "artist": "The Supremes",
        "year": 1966,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a2/CantHurryLove_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250829131554"
      }
    ]
  },
  {
    "id": "mod-jd3",
    "mod": true,
    "shortName": "MOD JD 3",
    "title": "MOD: Just Dance 3",
    "listName": "Just Dance 3",
    "ytTitle": "Just Dance",
    "accent": "#ff1493",
    "accent2": "#00c8ff",
    "releaseNote": "Lista de Just Dance Unlimited",
    "ps3Summary": "Canciones de Just Dance 3.",
    "unlockGuide": "Just Dance Unlimited para PS3 es un mod de Just Dance 2018 hecho por Just Antonio. Funciona sin internet y las listas se cambian instalando su paquete (PKG) desde el disco de soporte. Necesita una PS3 modificada (HEN o CFW).",
    "songs": [
      {
        "title": "Airplanes",
        "artist": "B.o.B ft. Hayley Williams of Paramore",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f0/Airplanes_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624223721"
      },
      {
        "title": "Apache (Jump On It)",
        "artist": "The Sugarhill Gang",
        "year": 1981,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0d/Apache_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211212626"
      },
      {
        "title": "Baby One More Time",
        "artist": "The Girly Team",
        "coverOf": "Britney Spears",
        "year": 1998,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d3/Babyonemorequat_jd3_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20210930175117"
      },
      {
        "title": "Baby Zouk",
        "artist": "Dr. Creole",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/56/Babyzouk_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211213638"
      },
      {
        "title": "Barbra Streisand (2019 Edit)",
        "artist": "Duck Sauce",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/47/BarbraStreisand_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211024453"
      },
      {
        "title": "Boogie Wonderland",
        "artist": "Groove Century",
        "coverOf": "Earth, Wind & Fire",
        "year": 1979,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/4c/BoogieWonderQUAT_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211202637"
      },
      {
        "title": "Boom",
        "artist": "Reggaeton Storm",
        "coverOf": "MC Magico & Alex Wilson",
        "year": 2005,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/46/Boom_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211202954"
      },
      {
        "title": "California Gurls",
        "artist": "Katy Perry ft. Snoop Dogg",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/58/CaliforniaGurls_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211023503"
      },
      {
        "title": "Crazy Little Thing Called Love",
        "artist": "Queen",
        "year": 1979,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0f/Crazylittle_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211202448"
      },
      {
        "title": "Dynamite",
        "artist": "Taio Cruz",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/ac/Dynamitequat_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211024653"
      },
      {
        "title": "E.T.",
        "artist": "Katy Perry",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d7/Et_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211202855"
      },
      {
        "title": "Forget You",
        "artist": "Cee Lo Green",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/ce/ForgetYou_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211202140"
      },
      {
        "title": "Giddy On Up (Giddy On Out)",
        "artist": "Laura Bell Bundy",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0a/Giddyonup_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211212125"
      },
      {
        "title": "Hungarian Dance No. 5",
        "artist": "Brahms By Just Dance Classical Orchestra",
        "year": 1869,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/fa/Hungariandance_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211213749"
      },
      {
        "title": "I Don't Feel Like Dancin'",
        "artist": "Scissor Sisters",
        "year": 2006,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/2e/Feellikedancing_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211024320"
      },
      {
        "title": "I Feel Love",
        "artist": "Donna Summer",
        "year": 1977,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d1/Ifeellove_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211203652"
      },
      {
        "title": "I Was Made For Lovin' You",
        "artist": "Kiss",
        "year": 1979,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8a/Iwasmade_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211212223",
        "repeated": true
      },
      {
        "title": "Jambo Mambo",
        "artist": "Olé Orquesta",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d0/Jambomambo_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211213139"
      },
      {
        "title": "Jump (For My Love)",
        "artist": "Girls Aloud",
        "year": 2003,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/63/Jumpga_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211202305"
      },
      {
        "title": "Kurio Ko Uddah Le Jana",
        "artist": "Bollywood Rainbow",
        "year": 1994,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bc/Kurio_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20210930173407"
      },
      {
        "title": "Land of 1000 Dances",
        "artist": "Wilson Pickett",
        "year": 1966,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0e/Athousanddances_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211205103"
      },
      {
        "title": "Lollipop",
        "artist": "MIKA",
        "year": 2007,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/11/Lollipop_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211023747"
      },
      {
        "title": "Mamasita",
        "artist": "Latino Sunset",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c5/Mamasita_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211213906"
      },
      {
        "title": "No Limit",
        "artist": "2 Unlimited",
        "year": 1993,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/62/Nolimit_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211024550"
      },
      {
        "title": "Party Rock Anthem",
        "artist": "LMFAO ft. Lauren Bennett and GoonRock",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d6/Partyrock_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211212725"
      },
      {
        "title": "Pata Pata",
        "artist": "African Ladies",
        "coverOf": "Miriam Makeba",
        "year": 1967,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a8/Patapata_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211212813"
      },
      {
        "title": "Promiscuous",
        "artist": "Nelly Furtado ft. Timbaland",
        "year": 2006,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/89/Promiscuous_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211201949"
      },
      {
        "title": "Pump It",
        "artist": "The Black Eyed Peas",
        "year": 2006,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ea/Pumpit_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211023647"
      },
      {
        "title": "Satellite",
        "artist": "Lena Meyer-Landrut",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/fe/Satellite_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211212923"
      },
      {
        "title": "She's Got Me Dancing",
        "artist": "Tommy Sparks",
        "year": 2009,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/67/Gotmedancing_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211205154"
      },
      {
        "title": "Somethin' Stupid",
        "artist": "Robbie Williams and Nicole Kidman",
        "year": 2001,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/68/Somethinstupid_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211213016"
      },
      {
        "title": "Soul Searchin'",
        "artist": "Groove Century",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3d/Soulsearch_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211213404"
      },
      {
        "title": "Spectronizer",
        "artist": "Sentai Express",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/fe/Spectronizer_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20221203020202"
      },
      {
        "title": "Take On Me",
        "artist": "a-ha",
        "year": 1985,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3a/Takeonme_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211023600"
      },
      {
        "title": "Teenage Dream",
        "artist": "Katy Perry",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/83/Teenagedream_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211043259"
      },
      {
        "title": "The Master Blaster",
        "artist": "Inspector Marceau",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3e/Masterblaster_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211213948"
      },
      {
        "title": "This Is Halloween",
        "artist": "Danny Elfman",
        "year": 1993,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0f/Halloweenquat_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211213054"
      },
      {
        "title": "Twist And Shake It",
        "artist": "The Girly Team",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/15/Twistshakeit_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624204246"
      },
      {
        "title": "Venus",
        "artist": "Bananarama",
        "year": 1986,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/09/Venusb_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230724165638"
      },
      {
        "title": "Why Oh Why",
        "artist": "Love Letter",
        "year": 2007,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/71/Whyowhy_jd2_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230222212904"
      }
    ]
  },
  {
    "id": "mod-jd4",
    "mod": true,
    "shortName": "MOD JD 4",
    "title": "MOD: Just Dance 4",
    "listName": "Just Dance 4",
    "ytTitle": "Just Dance",
    "accent": "#ff2e97",
    "accent2": "#ffd000",
    "releaseNote": "Lista de Just Dance Unlimited",
    "ps3Summary": "Canciones de Just Dance 4.",
    "unlockGuide": "Just Dance Unlimited para PS3 es un mod de Just Dance 2018 hecho por Just Antonio. Funciona sin internet y las listas se cambian instalando su paquete (PKG) desde el disco de soporte. Necesita una PS3 modificada (HEN o CFW).",
    "songs": [
      {
        "title": "Aserejé (The Ketchup Song)",
        "artist": "Las Ketchup",
        "year": 2002,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3a/Ketchupsong_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928224051"
      },
      {
        "title": "Beauty And A Beat",
        "artist": "Justin Bieber ft. Nicki Minaj",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/ff/Beautyandabeat_jd4_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170227143436"
      },
      {
        "title": "Beware Of The Boys (Mundian To Bach Ke)",
        "artist": "Panjabi MC",
        "year": 1998,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/43/Bewareof_jd4_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211004204607"
      },
      {
        "title": "Call Me Maybe",
        "artist": "Carly Rae Jepsen",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/82/Callmemaybe_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928064318"
      },
      {
        "title": "Can't Take My Eyes Off You",
        "artist": "Boys Town Gang",
        "year": 1982,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/81/Canttakemyeyes_jd4_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181027224125"
      },
      {
        "title": "Can't Take My Eyes Off You",
        "artist": "Boys Town Gang",
        "year": 1982,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/81/Canttakemyeyes_jd4_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181027224125"
      },
      {
        "title": "Cercavo Amore",
        "artist": "Emma",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/33/Amore_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624174251"
      },
      {
        "title": "Crucified",
        "artist": "Army Of Lovers",
        "year": 1991,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/fa/Crucifiedquat_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200625030250"
      },
      {
        "title": "Die Young",
        "artist": "Ke$ha",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/54/Dieyoungdlc_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250809032814"
      },
      {
        "title": "Diggin' In The Dirt",
        "artist": "Stefanie Heinzmann",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/18/Diggin_jdnow_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928073018"
      },
      {
        "title": "Disturbia",
        "artist": "Rihanna",
        "year": 2008,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d8/Disturbia_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928073510"
      },
      {
        "title": "Domino",
        "artist": "Jessie J",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0a/Domino_jdnow_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928073951"
      },
      {
        "title": "Gangnam Style",
        "artist": "PSY",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/ae/Gangnamstyledlc_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250809031131"
      },
      {
        "title": "Gold Dust",
        "artist": "DJ Fresh",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6e/Golddust_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628081413"
      },
      {
        "title": "Good Feeling",
        "artist": "Flo Rida",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/23/Goodfeeling_jdnow_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928091620"
      },
      {
        "title": "Good Feeling",
        "artist": "Flo Rida",
        "year": 2011,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/23/Goodfeeling_jdnow_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928091620"
      },
      {
        "title": "Heavy Cross",
        "artist": "Gossip",
        "year": 2009,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a3/Heavycross_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624132413"
      },
      {
        "title": "Hit 'Em Up Style (Oops!)",
        "artist": "Blu Cantrell",
        "year": 2001,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f3/Hitemup_jdnow_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20180710205808"
      },
      {
        "title": "Hit The Lights",
        "artist": "Selena Gomez and The Scene",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/62/Hitthelights_jdnow_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928093432"
      },
      {
        "title": "I Like It",
        "artist": "The Blackout Allstars",
        "year": 1994,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/54/ILikeItLike_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624175512"
      },
      {
        "title": "Istanbul",
        "artist": "They Might Be Giants",
        "year": 1990,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8c/Istanbulquat_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628124759"
      },
      {
        "title": "Jailhouse Rock",
        "artist": "Elvis Presley",
        "year": 1957,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1c/Jailhousequat_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624215446"
      },
      {
        "title": "Jailhouse Rock",
        "artist": "Elvis Presley",
        "year": 1957,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1c/Jailhousequat_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624215446"
      },
      {
        "title": "Love You Like A Love Song",
        "artist": "Selena Gomez and The Scene",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bf/Loveyoulike_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628140832"
      },
      {
        "title": "Maneater",
        "artist": "Nelly Furtado",
        "year": 2006,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/98/Maneater_jd4_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928232606"
      },
      {
        "title": "Mas Que Nada",
        "artist": "Sergio Mendes ft. The Black Eyed Peas",
        "year": 2006,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/23/MasQueNada_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20200806105130"
      },
      {
        "title": "Moves Like Jagger",
        "artist": "Maroon 5 ft. Christina Aguilera",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/88/Moveslikedlc_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250809024915"
      },
      {
        "title": "Mr. Saxobeat",
        "artist": "Alexandra Stan",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/ca/Mrsaxobeat_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220411142215"
      },
      {
        "title": "Never Gonna Give You Up",
        "artist": "Rick Astley",
        "year": 1987,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f0/Nevergonna_jd4_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140929000956"
      },
      {
        "title": "Oath",
        "artist": "Cher Lloyd ft. Becky G",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a6/Oath_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200625223919"
      },
      {
        "title": "Oh No!",
        "artist": "Marina and The Diamonds",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/14/Ohno_jd4_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140929001640"
      },
      {
        "title": "On The Floor",
        "artist": "Jennifer Lopez ft. Pitbull",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/43/OnTheFloor_jdnow_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140929002844"
      },
      {
        "title": "Oops!... I Did It Again",
        "artist": "The Girly Team",
        "coverOf": "Britney Spears",
        "year": 2000,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/4b/Ididitagainquat_jdnow_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928093842"
      },
      {
        "title": "Part of Me",
        "artist": "Katy Perry",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5d/Partofmedlc_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250819063407"
      },
      {
        "title": "PrimaDonna",
        "artist": "Marina and The Diamonds",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/78/Primadonna_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624230346"
      },
      {
        "title": "Rock N' Roll (Will Take You To The Mountain)",
        "artist": "Skrillex",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/ce/Rocknroll_jdnow_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140929011951"
      },
      {
        "title": "So Glamorous",
        "artist": "The Girly Team",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/2f/Glamorouscusto_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928090551"
      },
      {
        "title": "Super Bass",
        "artist": "Nicki Minaj",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3c/Superbass_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624224630"
      },
      {
        "title": "Superstition",
        "artist": "Stevie Wonder",
        "year": 1972,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1f/Superstition_jd4_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20180624213855"
      },
      {
        "title": "The Final Countdown",
        "artist": "Europe",
        "year": 1986,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d0/Thefinalcountdown_jd4_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181027224022"
      },
      {
        "title": "Time Warp",
        "artist": "Halloween Thrills",
        "coverOf": "The Rocky Horror Picture Show",
        "year": 1975,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/23/Timewarpquat_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200205002304"
      },
      {
        "title": "Tribal Dance",
        "artist": "2 Unlimited",
        "year": 1993,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e8/Tribaldance_jd4_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140924210900"
      },
      {
        "title": "Tribal Dance",
        "artist": "2 Unlimited",
        "year": 1993,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e8/Tribaldance_jd4_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140924210900"
      },
      {
        "title": "Want U Back",
        "artist": "Cher Lloyd ft. Astro",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/cc/Wantubackdlc_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200219143325"
      },
      {
        "title": "We No Speak Americano",
        "artist": "Hit The Electro Beat",
        "coverOf": "Yolanda Be Cool & DCUP",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6a/Americano_jd4_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928055006"
      },
      {
        "title": "We R Who We R",
        "artist": "Ke$ha",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/51/Werwhowerdlc_jd4_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20190706182228"
      },
      {
        "title": "You Make Me Feel...",
        "artist": "Cobra Starship ft. Sabi",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5f/Youmakemefeeldlc_jd4_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20150313232308"
      },
      {
        "title": "You're The First, The Last, My Everything",
        "artist": "Barry White",
        "year": 1974,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9f/Yourethefirst_jd4_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140924211045"
      }
    ]
  },
  {
    "id": "mod-dlc",
    "mod": true,
    "shortName": "MOD DLC 14-15",
    "title": "MOD: 2014-2015 DLC",
    "listName": "2014-2015 DLC",
    "ytTitle": "Just Dance",
    "accent": "#00c9a7",
    "accent2": "#ff5c77",
    "releaseNote": "Lista de Just Dance Unlimited",
    "ps3Summary": "Canciones que se vendían aparte como contenido descargable de Just Dance 2014 y 2015.",
    "unlockGuide": "Just Dance Unlimited para PS3 es un mod de Just Dance 2018 hecho por Just Antonio. Funciona sin internet y las listas se cambian instalando su paquete (PKG) desde el disco de soporte. Necesita una PS3 modificada (HEN o CFW).",
    "songs": [
      {
        "title": "#thatPOWER",
        "artist": "will.I.am ft. Justin Bieber",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/81/Thatpower_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023046"
      },
      {
        "title": "Alfonso Signorini (Eroe Nazionale)",
        "artist": "Fedez",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/07/Alfonso_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200110024917"
      },
      {
        "title": "American Girl",
        "artist": "Bonnie McKee",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1c/Americangirldlc_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928054638"
      },
      {
        "title": "Applause",
        "artist": "Lady Gaga",
        "year": 2013,
        "unlockType": "base",
        "noVideo": true,
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e0/Limagolf1_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023237"
      },
      {
        "title": "Blurred Lines",
        "artist": "Robin Thicke ft. Pharrell Williams",
        "year": 2013,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5b/Blurredlines_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200110023644"
      },
      {
        "title": "Boom Clap",
        "artist": "Charli XCX",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/02/Boomclapdlc_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20260807004748"
      },
      {
        "title": "Break Free",
        "artist": "Ariana Grande ft. Zedd",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/66/Breakfreedlc_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200118105600"
      },
      {
        "title": "Can't Get Enough",
        "artist": "Becky G ft. Pitbull",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ea/Cantgetenoughdlc_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250810225838"
      },
      {
        "title": "Can't Hold Us",
        "artist": "Macklemore & Ryan Lewis ft. Ray Dalton",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f9/Cantholddlc_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220712125530"
      },
      {
        "title": "Danse (Pop version)",
        "artist": "Tal",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/84/Danse_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023701"
      },
      {
        "title": "Dançando",
        "artist": "Ivete Sangalo",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6b/Dancando_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240615103830"
      },
      {
        "title": "Don't You Worry Child",
        "artist": "Swedish House Mafia",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f1/Dontyouworrydlc_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250830213905"
      },
      {
        "title": "Follow The Leader",
        "artist": "Wisin & Yandel ft. Jennifer Lopez",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b7/Followtheleader_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023451"
      },
      {
        "title": "Funhouse",
        "artist": "P!nk",
        "year": 2008,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/49/Funhousedlc_jd2014_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240603195825"
      },
      {
        "title": "I Luh Ya Papi",
        "artist": "Jennifer Lopez ft. French Montana",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/60/Luhyapapi_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200118093639"
      },
      {
        "title": "I Need Your Love",
        "artist": "Calvin Harris ft. Ellie Goulding",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/36/Ineedyourlovedlc_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200118113227"
      },
      {
        "title": "India Waale",
        "artist": "From the movie Happy New Year",
        "previewArtist": "Neeti Mohan",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/10/Indiawaaledlc_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200118113003"
      },
      {
        "title": "Just Dance",
        "artist": "Lady Gaga ft. Colby O' Donis",
        "year": 2008,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a4/Justdance_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216022840"
      },
      {
        "title": "Kiss Kiss",
        "artist": "Prince Royce",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/29/Kisskiss_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216024852"
      },
      {
        "title": "Let It Go",
        "artist": "Disney's Frozen",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7b/Letitgo_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200118091632"
      },
      {
        "title": "Movement is Happiness (Find Your Thing)",
        "artist": "Avishay Goren and Yossi Cohen",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/55/Findyourmove_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216025100"
      },
      {
        "title": "My Main Girl",
        "artist": "MainStreet",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/26/Maingirldlc_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628143856"
      },
      {
        "title": "One Way Or Another (Teenage Kicks)",
        "artist": "One Direction",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0c/Onewaydlc_jd2014_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200218195750"
      },
      {
        "title": "Papaoutai",
        "artist": "Stromae",
        "year": 2013,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/88/Papaoutai_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216031403"
      },
      {
        "title": "Papaoutai",
        "artist": "Stromae",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/88/Papaoutai_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216031403"
      },
      {
        "title": "Pound The Alarm",
        "artist": "Nicki Minaj",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c7/Poundthealarm_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023144"
      },
      {
        "title": "Roar",
        "artist": "Katy Perry",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/87/Kilopapadlc_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624150922"
      },
      {
        "title": "Rock N Roll",
        "artist": "Avril Lavigne",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8b/Rocknrolldlc_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20251204105305"
      },
      {
        "title": "Safe And Sound",
        "artist": "Capital Cities",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/44/SafeAndSound_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20170313190213"
      },
      {
        "title": "Sexy And I Know It",
        "artist": "LMFAO",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e9/Sexyandiknowitdlc_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200218195331"
      },
      {
        "title": "The Other Side",
        "artist": "Jason Derulo",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7b/Otherside_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023634"
      },
      {
        "title": "The World Is Ours",
        "artist": "David Correy ft. Monobloco",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7b/Theworlddlc_jd2014_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220503012900"
      },
      {
        "title": "Till I Find You",
        "artist": "Austin Mahone",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3d/Findyou_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200625161119"
      },
      {
        "title": "Timber",
        "artist": "Pitbull ft. Ke$ha",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/87/Timberdlc_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240615103456"
      },
      {
        "title": "Wake Me Up",
        "artist": "Avicii",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/fe/Wakemeupdlc_jd2014_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624205325"
      },
      {
        "title": "Waking Up In Vegas",
        "artist": "Katy Perry",
        "year": 2008,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a8/Wakingup_jd2014_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200110033149"
      },
      {
        "title": "We Can't Stop",
        "artist": "Miley Cyrus",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d6/Wecantstopdlc_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200219143708",
        "repeated": true
      },
      {
        "title": "What About Love",
        "artist": "Austin Mahone",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7a/Whataboutlovedlc_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20190324145046"
      }
    ]
  },
  {
    "id": "mod-u16",
    "mod": true,
    "shortName": "MOD 2016-2018",
    "title": "MOD: Unlimited 2016-2018",
    "listName": "Unlimited 2016-2018",
    "ytTitle": "Just Dance",
    "accent": "#ff6b00",
    "accent2": "#ff1e8e",
    "releaseNote": "Lista de Just Dance Unlimited",
    "ps3Summary": "Exclusivas del servicio online Just Dance Unlimited de la época de 2016 a 2018, al que la PS3 no tenía acceso.",
    "unlockGuide": "Just Dance Unlimited para PS3 es un mod de Just Dance 2018 hecho por Just Antonio. Funciona sin internet y las listas se cambian instalando su paquete (PKG) desde el disco de soporte. Necesita una PS3 modificada (HEN o CFW).",
    "songs": [
      {
        "title": "Ain't My Fault",
        "artist": "Zara Larsson",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/44/AintMy_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20170530100033"
      },
      {
        "title": "All You Gotta Do",
        "artist": "The Just Dance Band",
        "year": 2017,
        "unlockType": "base",
        "noVideo": true,
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c3/Allyougotta_cover_generic_8thgen.png/revision/latest/scale-to-width-down/400?cb=20200217012750"
      },
      {
        "title": "Am I Wrong",
        "artist": "Nico & Vinz",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/af/Amiwrong_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208081918"
      },
      {
        "title": "bad guy",
        "artist": "Billie Eilish",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d4/Badguy_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103205802"
      },
      {
        "title": "Balkan Blast Remix",
        "artist": "Angry Birds",
        "year": 2015,
        "unlockType": "base",
        "variant": "Mashup",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/cb/AngryBirdsMU_Cover_Phone.jpg/revision/latest/scale-to-width-down/400?cb=20160605054524"
      },
      {
        "title": "Better Call The Handyman",
        "artist": "Just Vibes",
        "unlockType": "base",
        "variant": "Double Rumble"
      },
      {
        "title": "Better When I'm Dancin'",
        "artist": "Meghan Trainor",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0b/Betterwhen_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208082046"
      },
      {
        "title": "Blurred Lines",
        "artist": "Robin Thicke ft. Pharrell Williams",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5b/Blurredlines_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200110023644"
      },
      {
        "title": "Born This Way",
        "artist": "Lady Gaga",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d1/Bornthisway_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313063149"
      },
      {
        "title": "Cake By The Ocean",
        "artist": "DNCE",
        "year": 2015,
        "unlockType": "base",
        "noVideo": true,
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a6/Cakebytheocean_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161028111127"
      },
      {
        "title": "Cheap Thrills",
        "artist": "Sia ft. Sean Paul",
        "year": 2016,
        "unlockType": "base",
        "variant": "Mashup",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/ba/CheapThrillsCMU_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20170615185529"
      },
      {
        "title": "Cheerleader (Felix Jaehn Remix)",
        "artist": "OMI",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/82/Cheerleader_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208082528"
      },
      {
        "title": "Chiwawa",
        "artist": "Wanko Ni Mero Mero",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6f/Chiwawa_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208082541"
      },
      {
        "title": "Copacabana",
        "artist": "Frankie Bostello",
        "coverOf": "Barry Manilow",
        "year": 1978,
        "unlockType": "base",
        "variant": "Mashup",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5e/CopacabanaMU_Cover_Generic.jpg/revision/latest/scale-to-width-down/400?cb=20160724002310"
      },
      {
        "title": "DADDY",
        "artist": "PSY ft. CL of 2NE1",
        "year": 2015,
        "unlockType": "base",
        "variant": "Mashup",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ee/Daddymu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170222175502"
      },
      {
        "title": "Dame Tu Cosita",
        "artist": "El Chombo ft. Cutty Ranks",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8f/Dametu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628075059"
      },
      {
        "title": "Dancing Queen",
        "artist": "ABBA",
        "year": 1976,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/4e/Dancingqueen_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200625180655"
      },
      {
        "title": "Don't Let Me Down",
        "artist": "The Chainsmokers ft. Daya",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/63/DontLet_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20250628034929"
      },
      {
        "title": "Don't Worry",
        "artist": "Madcon ft. Ray Dalton",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/ff/DontWorryMadcon_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20170126133641"
      },
      {
        "title": "El Sabor Del Ritmo",
        "artist": "Just Vibes",
        "year": 2017,
        "unlockType": "base",
        "variant": "Double Rumble",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a5/Switchmariachi_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20171016200936"
      },
      {
        "title": "Error",
        "artist": "Natalia Nykiel",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/77/Error_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628071652"
      },
      {
        "title": "Feel It Still",
        "artist": "Portugal. The Man",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/90/Feelit_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628074114"
      },
      {
        "title": "Food Paradise",
        "artist": "Just Vibes",
        "year": 2011,
        "unlockType": "base",
        "variant": "Double Rumble",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/57/Switchchef_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20171016200933"
      },
      {
        "title": "Fun",
        "artist": "Pitbull ft. Chris Brown",
        "year": 2015,
        "unlockType": "base",
        "variant": "Mashup",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8e/FunMU_Cover_Phone.jpg/revision/latest/scale-to-width-down/400?cb=20160605054653"
      },
      {
        "title": "Get Ugly",
        "artist": "Jason Derulo",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/38/Getugly_cover%402x.jpg/revision/latest/scale-to-width-down/400?cb=20160226094456"
      },
      {
        "title": "Ghost In The Keys",
        "artist": "Halloween Thrills",
        "year": 2016,
        "unlockType": "base",
        "variant": "Mashup",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ef/Ghostinthekeysmu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170222175505"
      },
      {
        "title": "HandClap",
        "artist": "Fitz and the Tantrums",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0a/HandClap_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20170323093130"
      },
      {
        "title": "HandClap",
        "artist": "Fitz and the Tantrums",
        "year": 2016,
        "unlockType": "base",
        "variant": "Fan",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0a/HandClap_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20170323093130"
      },
      {
        "title": "Hips Don't Lie",
        "artist": "Shakira ft. Wyclef Jean",
        "year": 2006,
        "unlockType": "base",
        "variant": "Mashup",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/89/Hipsmu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170222175505"
      },
      {
        "title": "Hips Don't Lie",
        "artist": "Shakira ft. Wyclef Jean",
        "year": 2006,
        "unlockType": "base",
        "variant": "VIP",
        "noVideo": true,
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5a/Hips_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161028111738"
      },
      {
        "title": "Hold My Hand",
        "artist": "Jesse Glynne",
        "previewArtist": "Jess Glynne",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/20/Holdmyhand_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208083040"
      },
      {
        "title": "How Deep Is Your Love",
        "artist": "Calvin Harris & Disciples",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3d/HowDeep_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20170302195311"
      },
      {
        "title": "Imya 505",
        "artist": "Vremya i Steklo",
        "previewTitle": "Имя 505",
        "previewArtist": "Время и Стекло",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e3/Imya505_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628122549"
      },
      {
        "title": "Irish Meadow Dance",
        "artist": "O'Callaghan's Orchestra",
        "year": 2015,
        "unlockType": "base",
        "variant": "Mashup",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/ba/SaintPatrickMU_Cover_Generic.jpg/revision/latest/scale-to-width-down/400?cb=20170803152925"
      },
      {
        "title": "J'Suis Pas Jalouse",
        "artist": "Andy",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/ab/Andy_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200521041244"
      },
      {
        "title": "Je sais pas danser",
        "artist": "Natoo",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8e/Natoo_cover_generic_beta.jpg/revision/latest/scale-to-width-down/400?cb=20200211122534"
      },
      {
        "title": "Juju On That Beat (TZ Anthem)",
        "artist": "Zay Hilfigerrr & Zayion McCall",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ec/Juju_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20161221104959"
      },
      {
        "title": "Just Mario",
        "artist": "Ubisoft Meets Nintendo",
        "unlockType": "base"
      },
      {
        "title": "Lean On",
        "artist": "Major Lazer ft. MO & DJ Snake",
        "year": 2015,
        "unlockType": "base",
        "variant": "Mashup",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1d/Leanonmu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170222175506"
      },
      {
        "title": "Let Me Love You",
        "artist": "DJ Snake ft. Justin Bieber",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/59/Blackmamba_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161117190631"
      },
      {
        "title": "Me Too",
        "artist": "Meghan Trainor",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/17/MeToo_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20170223100941"
      },
      {
        "title": "Mi Gente",
        "artist": "J. Balvin, Willy William",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/4a/Migente_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20180222095654"
      },
      {
        "title": "Naughty Girl",
        "artist": "Beyoncé",
        "year": 2003,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/cd/Naughtygirl_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20171015184942"
      },
      {
        "title": "No Control",
        "artist": "One Direction",
        "year": 2014,
        "unlockType": "base",
        "variant": "Mashup",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/fb/Nocontrolmu_cover_online.png/revision/latest/scale-to-width-down/400?cb=20160123013909"
      },
      {
        "title": "No Lie",
        "artist": "Sean Paul ft. Dua Lipa",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e0/Nolie_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628142150"
      },
      {
        "title": "Oishii Oishii",
        "artist": "Wanko Ni Mero Mero",
        "year": 2016,
        "unlockType": "base",
        "noVideo": true,
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bf/Oishii_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161028112207"
      },
      {
        "title": "Ona Tanczy Dla Mnie",
        "artist": "Weekend",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5b/Onatanczydlamnie_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628144146"
      },
      {
        "title": "RADICAL",
        "artist": "Dyro & Dannic",
        "year": 2014,
        "unlockType": "base",
        "variant": "Mashup",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bd/Radicalmu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170222175506"
      },
      {
        "title": "Same Old Love",
        "artist": "Selena Gomez",
        "year": 2015,
        "unlockType": "base",
        "variant": "Mashup",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3a/Stargatemu_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20250508123341"
      },
      {
        "title": "Sax",
        "artist": "Fleur East",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/fa/Sax_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200307041531"
      },
      {
        "title": "September",
        "artist": "Equinox Stars",
        "coverOf": "Earth, Wind & Fire",
        "year": 1978,
        "unlockType": "base",
        "variant": "Mashup",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/22/Septembermu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170222175507"
      },
      {
        "title": "Shut Up And Dance",
        "artist": "Walk The Moon",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/78/Shutup_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208083534"
      },
      {
        "title": "SMILE",
        "artist": "IOWA",
        "previewTitle": "Улыбайся",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3a/Ulibayssia_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200625161658"
      },
      {
        "title": "Sports 'Til I Drop",
        "artist": "Just Vibes",
        "unlockType": "base",
        "variant": "Double Rumble",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3b/Switchsport_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20171016201056"
      },
      {
        "title": "Stadium Flow",
        "artist": "Imposs",
        "year": 2015,
        "unlockType": "base",
        "noVideo": true,
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9f/Stadiumflow_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313070851"
      },
      {
        "title": "Sugar Dance",
        "artist": "The Just Dance Band",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3e/Sugardance_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200217011315"
      },
      {
        "title": "Sun",
        "artist": "Demo",
        "previewTitle": "Солнышко",
        "previewArtist": "Демо",
        "year": 1999,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a0/Sun_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20171025185218"
      },
      {
        "title": "Tales Of The Cauldron",
        "artist": "Just Vibes",
        "unlockType": "base",
        "variant": "Double Rumble",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/05/Switchwitch_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20171016201058"
      },
      {
        "title": "Taste The Feeling",
        "artist": "Avicii vs. Conrad Sewell",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/42/Tastethefeeling_cover%402x.jpg/revision/latest/scale-to-width-down/400?cb=20160310111624"
      },
      {
        "title": "Taste The Feeling",
        "artist": "Avicii vs. Conrad Sewell",
        "year": 2016,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/42/Tastethefeeling_cover%402x.jpg/revision/latest/scale-to-width-down/400?cb=20160310111624"
      },
      {
        "title": "The Greatest",
        "artist": "Sia",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c2/Thegreatest_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200905151348"
      },
      {
        "title": "This Is How We Do",
        "artist": "Katy Perry",
        "year": 2014,
        "unlockType": "base",
        "variant": "Mashup",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e5/Thisishowmu_cover_online.png/revision/latest/scale-to-width-down/400?cb=20151231180944"
      },
      {
        "title": "This Is How We Do",
        "artist": "Katy Perry",
        "year": 2014,
        "unlockType": "base",
        "variant": "Fan",
        "noVideo": true,
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/94/Thisishow_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208083857"
      },
      {
        "title": "Thumbs",
        "artist": "Sabrina Carpenter",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/28/Thumbs_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20171018190839"
      },
      {
        "title": "Turn Up The Love",
        "artist": "Far East Movement ft. Cover Drive",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ed/Turnupthelove_jd2014_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023514"
      },
      {
        "title": "Wake Me Up Before You Go-Go",
        "artist": "Wham!",
        "year": 1984,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f5/WakeMeUp_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624231859"
      },
      {
        "title": "Want To Want Me",
        "artist": "Jason Derulo",
        "year": 2015,
        "unlockType": "base",
        "variant": "Mashup",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5c/WantToWantMeMU_Cover_Online.jpg/revision/latest/scale-to-width-down/400?cb=20151231181135"
      },
      {
        "title": "We No Speak Americano",
        "artist": "Hit The Electro Beat",
        "coverOf": "Yolanda Be Cool & DCUP",
        "year": 2010,
        "unlockType": "base",
        "variant": "Fan",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6a/Americano_jd4_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928055006"
      },
      {
        "title": "What Is Love",
        "artist": "Ultraclub 90",
        "coverOf": "Haddaway",
        "year": 1993,
        "unlockType": "base",
        "variant": "Mashup",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/34/Whatislovemu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170222175508"
      },
      {
        "title": "What Lovers Do",
        "artist": "Maroon 5 ft. SZA",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/45/Whatloversdo_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20180621113430"
      },
      {
        "title": "Worth It",
        "artist": "Fifth Harmony ft. Kid Ink",
        "year": 2015,
        "unlockType": "base",
        "variant": "Mashup",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f4/Worthitmu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170222175508"
      },
      {
        "title": "YOUTH",
        "artist": "Troye Sivan",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/dd/Youth_Cover_Generic.jpg/revision/latest/scale-to-width-down/400?cb=20161025062318"
      }
    ]
  },
  {
    "id": "mod-u19",
    "mod": true,
    "shortName": "MOD 2019-2021",
    "title": "MOD: Unlimited 2019-2021",
    "listName": "Unlimited 2019-2021",
    "ytTitle": "Just Dance",
    "accent": "#00b8d9",
    "accent2": "#7c3aed",
    "releaseNote": "Lista de Just Dance Unlimited",
    "ps3Summary": "Exclusivas del servicio online Just Dance Unlimited de la época de 2019 a 2021.",
    "unlockGuide": "Just Dance Unlimited para PS3 es un mod de Just Dance 2018 hecho por Just Antonio. Funciona sin internet y las listas se cambian instalando su paquete (PKG) desde el disco de soporte. Necesita una PS3 modificada (HEN o CFW).",
    "songs": [
      {
        "title": "10.000 Luchtballonnen",
        "artist": "K3",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/fc/10000lucht_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191102100918"
      },
      {
        "title": "1999",
        "artist": "Charli XCX & Troye Sivan",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5e/1999_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20260805202638"
      },
      {
        "title": "All The Stars",
        "artist": "Kendrick Lamar ft. SZA",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/49/Allthestars_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211007145049"
      },
      {
        "title": "Always Look On The Bright Side Of Life",
        "artist": "The Frankie Bostello Orchestra",
        "coverOf": "Monty Python",
        "year": 1979,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/32/Alwayslookon_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191103205755"
      },
      {
        "title": "Bang Bang Bang",
        "artist": "BIGBANG",
        "year": 2015,
        "unlockType": "base",
        "noVideo": true,
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f5/Bang2019_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200129191011"
      },
      {
        "title": "BBoom BBoom",
        "artist": "MOMOLAND",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/60/Bboombboom_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240605033342"
      },
      {
        "title": "Boys",
        "artist": "Lizzo",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3a/Boys_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191205023237"
      },
      {
        "title": "Boys",
        "artist": "Lizzo",
        "year": 2018,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3a/Boys_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191205023237"
      },
      {
        "title": "Calypso",
        "artist": "Luis Fonsi ft. Stefflon Don",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/67/CalypsoFAN_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20210406152559"
      },
      {
        "title": "Come Back Home",
        "artist": "2NE1",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/83/Comebackhome_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20210429093516"
      },
      {
        "title": "Crayon",
        "artist": "G-Dragon",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/54/Crayon_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200806104852"
      },
      {
        "title": "Criminal",
        "artist": "Natti Natasha & Ozuna",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b7/Criminal_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20190322021459"
      },
      {
        "title": "Dans van de Farao",
        "artist": "K3",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/4a/Dansvandefarao_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20201110193703"
      },
      {
        "title": "DjaDja",
        "artist": "Aya Nakamura",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/80/DjaDja_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628070536"
      },
      {
        "title": "Don't Call Me Up",
        "artist": "Mabel",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bd/Dontcall_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200124060941"
      },
      {
        "title": "Don't Go Yet",
        "artist": "Camila Cabello",
        "year": 2021,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/66/Dontgoyet_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211104002948"
      },
      {
        "title": "Done For Me",
        "artist": "Charlie Puth ft. Kehlani",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/76/Doneforme_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181220150154"
      },
      {
        "title": "DRUM GO DUM",
        "artist": "K/DA",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/54/Kdance_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20201125174154"
      },
      {
        "title": "Fire On The Floor",
        "artist": "Michelle Delamor",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c6/Fireonthedancefloor_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191127062739"
      },
      {
        "title": "Flash (Just Dance Version)",
        "artist": "Bilal Hassani, avec Sulivan Gwed, Paola Locatelli et Sundy Jules",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5f/Flash_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20201110185340"
      },
      {
        "title": "Girls Like",
        "artist": "Tinie Tempah ft. Zara Larsson",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/72/Girlslike_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20210128142015"
      },
      {
        "title": "Hala Bel Khamis",
        "artist": "Maan Barghouth",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/09/Halabel_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200213215150"
      },
      {
        "title": "Head & Heart",
        "artist": "Joel Corry ft. MNEK",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a9/Headandheart_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20210715141155"
      },
      {
        "title": "Hype",
        "artist": "Dizzee Rascal & Calvin Harris",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c0/Hype_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200723103759"
      },
      {
        "title": "Into The Unknown",
        "artist": "Disney's Frozen 2",
        "previewArtist": "Idina Menzel",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f1/Lullaby_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191123054754"
      },
      {
        "title": "Intoxicated",
        "artist": "Martin Solveig & GTA",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/50/Intoxicated_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20210722132146"
      },
      {
        "title": "John Cena",
        "artist": "Sho Madjozi",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/77/Johncena_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20210729143439"
      },
      {
        "title": "Juice",
        "artist": "Lizzo",
        "year": 2019,
        "unlockType": "base",
        "variant": "Flying Steps",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c6/Juice_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20201105150457"
      },
      {
        "title": "Jump",
        "artist": "Major Lazer ft. Busy Signal",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b7/JumpMaLa_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191127063211"
      },
      {
        "title": "Karaoke Forever - Future Underworld Mix",
        "artist": "Alan Tam",
        "year": 1990,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9f/Karaokeforeverchn_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628124535"
      },
      {
        "title": "La Respuesta",
        "artist": "Becky G ft. Maluma",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/da/Larespuesta_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200730102115"
      },
      {
        "title": "Leg Song",
        "artist": "LULU",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/67/Legsongchn_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628130931"
      },
      {
        "title": "Lush Life",
        "artist": "Zara Larsson",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/dd/Lush_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20190314132417"
      },
      {
        "title": "Make Me Feel",
        "artist": "Janelle Monae",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6a/Makemefeel_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181211222028"
      },
      {
        "title": "Mayores",
        "artist": "Becky G, Bad Bunny",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d3/Mayores_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191108013436"
      },
      {
        "title": "Medicina",
        "artist": "Anitta",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b9/Medicina_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20190307150621"
      },
      {
        "title": "Medicina",
        "artist": "Anitta",
        "year": 2018,
        "unlockType": "base",
        "variant": "Alternativa",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b9/Medicina_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20190307150621"
      },
      {
        "title": "Monster",
        "artist": "EXO",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/52/Monster_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20210415162512"
      },
      {
        "title": "New Reality",
        "artist": "Gigi Rowe",
        "year": 2018,
        "unlockType": "base",
        "noVideo": true,
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a7/NewRealityVIP_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20190313011832"
      },
      {
        "title": "New World",
        "artist": "Krewella, Yellow Claw ft. Vava",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/ca/Newworld_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20180821090038"
      },
      {
        "title": "On Ne Porte Pas De Sous-Vetements",
        "artist": "McFly & Carlito",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/4f/Onneportepas_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181211221336"
      },
      {
        "title": "Panini",
        "artist": "Lil Nas X",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/40/Panini_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20191219185921"
      },
      {
        "title": "Peanut Butter Jelly",
        "artist": "Galantis",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/90/Peanut_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20190711095222"
      },
      {
        "title": "Rainbow Beats",
        "artist": "Yi Yan / Zhao Fang Jing / Suika Kune / feizaojun",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/96/Rainbowrhythm_jd2020c_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200806154756"
      },
      {
        "title": "Spinning",
        "artist": "MONATIK",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/cb/Spinning_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20191113171819"
      },
      {
        "title": "Stupid Love",
        "artist": "Lady Gaga",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c2/Stupidlove_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20210121132107"
      },
      {
        "title": "Sucker",
        "artist": "Jonas Brothers",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/35/Sucker_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200116154415"
      },
      {
        "title": "Swish Swish",
        "artist": "Katy Perry ft. Nicki Minaj",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e1/Swishswish_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20171018210623"
      },
      {
        "title": "The Way I Are",
        "artist": "Timbaland ft. Keri Hilson, D.O.E., Sebastian",
        "year": 2007,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/ad/Thewayiare_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20210422110535"
      },
      {
        "title": "There Is Nothing Better In The World",
        "artist": "Bremenskiye Muzykanty",
        "year": 1969,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/52/Bremen_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628062259"
      },
      {
        "title": "Tusa",
        "artist": "Karol G, Nicki Minaj",
        "year": 2019,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3e/Tusa_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20201124154812"
      },
      {
        "title": "U.S.A.",
        "artist": "DA PUMP",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9f/Usa_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20201112184349"
      },
      {
        "title": "White Noise",
        "artist": "Disclosure ft. AlunaGeorge",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/01/Whitenoise_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200813100124"
      },
      {
        "title": "Woman Like Me",
        "artist": "Little Mix ft. Nicki Minaj",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3f/WomanLikeMe_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20200514115339"
      },
      {
        "title": "X",
        "artist": "Nicky Jam & J Balvin",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0f/EQUIS_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20200520142952"
      },
      {
        "title": "You Don't Know Me",
        "artist": "Jax Jones ft. RAYE",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9e/Dontknowme_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191127064000"
      }
    ]
  },
  {
    "id": "mod-u22",
    "mod": true,
    "shortName": "MOD 2022",
    "title": "MOD: Unlimited 2022",
    "listName": "Unlimited 2022",
    "ytTitle": "Just Dance",
    "accent": "#ff007f",
    "accent2": "#6a00ff",
    "releaseNote": "Lista de Just Dance Unlimited",
    "ps3Summary": "Exclusivas del servicio online Just Dance Unlimited de 2022.",
    "unlockGuide": "Just Dance Unlimited para PS3 es un mod de Just Dance 2018 hecho por Just Antonio. Funciona sin internet y las listas se cambian instalando su paquete (PKG) desde el disco de soporte. Necesita una PS3 modificada (HEN o CFW).",
    "songs": [
      {
        "title": "A La Folie",
        "artist": "Julien Granel & Lena Situations",
        "year": 2021,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7b/Alafolie_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211104012655"
      },
      {
        "title": "Bad Habits",
        "artist": "Ed Sheeran",
        "year": 2021,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d9/Badhabits_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220602151208"
      },
      {
        "title": "Break My Heart",
        "artist": "Dua Lipa",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c5/Breakmyheart_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240615103938"
      },
      {
        "title": "Daisy",
        "artist": "Ashnikko",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0d/Daisy_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250202214701"
      },
      {
        "title": "Follow The White Rabbit",
        "artist": "Madison Beer",
        "year": 2021,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6e/FollowTheWhiteRabbit_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240615104416"
      },
      {
        "title": "Kiss Me More",
        "artist": "Doja Cat ft. SZA",
        "year": 2021,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ef/Kissmemore_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220324183957"
      },
      {
        "title": "Koi",
        "artist": "Gen Hoshino",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7a/Koi_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103233601"
      },
      {
        "title": "Level Up",
        "artist": "Ciara",
        "year": 2018,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/af/Levelup_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211103235744"
      },
      {
        "title": "Malibu",
        "artist": "Kim Petras",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f6/Malibu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240604180015"
      },
      {
        "title": "MONTERO (Call Me By Your Name)",
        "artist": "Lil Nas X",
        "year": 2021,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/89/Montero_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220317201914"
      },
      {
        "title": "Mood",
        "artist": "24kGoldn ft. iann dior",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bc/Mood_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211104000119"
      },
      {
        "title": "My Way",
        "artist": "Domino Saints",
        "year": 2021,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6f/Reebok_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211109125551"
      },
      {
        "title": "Positions",
        "artist": "Ariana Grande",
        "year": 2020,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/33/Positions_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220217150400"
      },
      {
        "title": "Princess",
        "artist": "Jam Hsiao",
        "year": 2009,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8b/Princess_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200812032011"
      },
      {
        "title": "Shoutout",
        "artist": "Lisa Pac",
        "year": 2021,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d9/Flyingstepvip_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211104014358"
      },
      {
        "title": "Waterval",
        "artist": "K3",
        "year": 2021,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f1/Langkawi_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20211209151551"
      }
    ]
  },
  {
    "id": "mod-abba",
    "mod": true,
    "shortName": "MOD ABBA",
    "title": "MOD: ABBA",
    "listName": "ABBA",
    "ytTitle": "Just Dance",
    "accent": "#2f6bff",
    "accent2": "#ff5fae",
    "releaseNote": "Lista de Just Dance Unlimited",
    "ps3Summary": "Canciones de ABBA: You Can Dance (2011), un juego que no salió en PS3.",
    "unlockGuide": "Just Dance Unlimited para PS3 es un mod de Just Dance 2018 hecho por Just Antonio. Funciona sin internet y las listas se cambian instalando su paquete (PKG) desde el disco de soporte. Necesita una PS3 modificada (HEN o CFW).",
    "songs": [
      {
        "title": "Dancing Queen",
        "artist": "ABBA",
        "year": 1976,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/4e/Dancingqueen_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200625180655"
      },
      {
        "title": "Fernando",
        "artist": "ABBA",
        "year": 1975,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/47/Abbafernando_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230518071843"
      },
      {
        "title": "Gimme! Gimme! Gimme! (A Man After Midnight)",
        "artist": "ABBA",
        "year": 1979,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/4f/Gimmegimme_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023414"
      },
      {
        "title": "Honey, Honey",
        "artist": "ABBA",
        "year": 1974,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/04/Abbahoneyhoney_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20180322130856"
      },
      {
        "title": "Knowing Me, Knowing You",
        "artist": "ABBA",
        "year": 1976,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/21/Abbaknowingme_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20180704142716"
      },
      {
        "title": "Lay All Your Love On Me",
        "artist": "ABBA",
        "year": 1980,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/46/Abbalayallyourlove_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20180322130856"
      },
      {
        "title": "Mamma Mia",
        "artist": "ABBA",
        "year": 1975,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0f/MammaMiaDOS_Cover_2x.png/revision/latest/scale-to-width-down/400?cb=20261012110448"
      },
      {
        "title": "Money, Money, Money",
        "artist": "ABBA",
        "year": 1976,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/09/Abbamoneymoney_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20180704145425"
      },
      {
        "title": "SOS",
        "artist": "ABBA",
        "year": 2006,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9a/Sos_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240603175217"
      },
      {
        "title": "Super Trouper",
        "artist": "ABBA",
        "year": 1980,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1b/Abbasupertrooper_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20180322130857"
      },
      {
        "title": "Take A Chance On Me",
        "artist": "ABBA",
        "year": 1977,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/54/ABBATakeAChance_Cover_1024.png/revision/latest/scale-to-width-down/400?cb=20190531032935"
      },
      {
        "title": "The Winner Takes It All",
        "artist": "ABBA",
        "year": 1980,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/df/ABBATheWinner_Cover_Generic.jpg/revision/latest/scale-to-width-down/400?cb=20180322201013"
      },
      {
        "title": "Voulez-Vous",
        "artist": "ABBA",
        "year": 1979,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3f/Abbavoulezvous_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20180704142730"
      },
      {
        "title": "Waterloo",
        "artist": "ABBA",
        "year": 1974,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c0/Abbawaterloo_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20180322130858"
      }
    ]
  },
  {
    "id": "mod-kids",
    "mod": true,
    "shortName": "MOD Kids",
    "title": "MOD: Kids",
    "listName": "Kids",
    "ytTitle": "Just Dance",
    "accent": "#f57a00",
    "accent2": "#00a58e",
    "releaseNote": "Lista de Just Dance Unlimited",
    "ps3Summary": "Canciones de la saga Just Dance Kids.",
    "unlockGuide": "Just Dance Unlimited para PS3 es un mod de Just Dance 2018 hecho por Just Antonio. Funciona sin internet y las listas se cambian instalando su paquete (PKG) desde el disco de soporte. Necesita una PS3 modificada (HEN o CFW).",
    "songs": [
      {
        "title": "A Pirate You Shall Be",
        "artist": "Tom Zehnder",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/eb/Kidspirateyoushallbe_jdn_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20161201105234"
      },
      {
        "title": "Accidentally in Love",
        "artist": "Counting Crows",
        "year": 2004,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d6/Kidsaccidentallyinlove_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624224829"
      },
      {
        "title": "Alphabet Song",
        "artist": "The Just Dance Kids",
        "year": 1835,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/21/Kidsabc_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250703095825"
      },
      {
        "title": "Day-O (The Banana Boat Song)",
        "artist": "Harry Belafonte",
        "year": 1956,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5e/Kidsdayo_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624225716"
      },
      {
        "title": "Five Little Monkeys",
        "artist": "The Just Dance Kids",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b1/Kidsfivelittlemonkeys_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624225810"
      },
      {
        "title": "Fraggle Rock Theme",
        "artist": "The Just Dance Kids",
        "unlockType": "base"
      },
      {
        "title": "Hickory Dickory Dock",
        "artist": "Tom Zehnder",
        "year": 1744,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/69/Kidshickorydickorydock_jdn_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20161201115525"
      },
      {
        "title": "I Like to Move It",
        "artist": "The Just Dance Kids",
        "coverOf": "Reel 2 Real",
        "year": 1993,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9c/Iliketomoveit_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240603181454"
      },
      {
        "title": "I've Been Working On The Railroad",
        "artist": "The Just Dance Kids",
        "year": 1894,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/48/Kidsworkingontherailroad_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624230453"
      },
      {
        "title": "If You're Happy and You Know It",
        "artist": "The Just Dance Kids",
        "year": 1957,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9d/Kidsifyourehappy_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624225951"
      },
      {
        "title": "Jingle Bells",
        "artist": "The Just Dance Kids",
        "year": 1857,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/96/Kidsjinglebells_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624230116"
      },
      {
        "title": "Mary Had a Little Lamb",
        "artist": "Tom Zehnder",
        "year": 1830,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bd/Kidsmaryhadalittlelamb_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624230201"
      },
      {
        "title": "The Lion Sleeps Tonight (Wimoweh)",
        "artist": "The Just Dance Kids",
        "coverOf": "The Tokens",
        "year": 1961,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d5/Lionsleeps_jdc_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20241015034128"
      },
      {
        "title": "We Go Well Together",
        "artist": "Goldheart",
        "year": 2003,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/ac/Kidswegowelltogether_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624230326"
      },
      {
        "title": "Wheels on The Bus",
        "artist": "The Just Dance Kids",
        "year": 1939,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f8/Kidswheelsonthebus_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624230404"
      }
    ]
  }
]);
