/**
 * Catálogo completo de canciones de Just Dance en PlayStation 3 (2011–2017)
 * Cada juego incluye su información de lanzamiento, sistema de desbloqueo en PS3
 * y todas las canciones con guía para desbloquearlas (cuando aplica).
 *
 * Tipos de unlockType:
 * - "base"      : Disponible desde el inicio en PS3
 * - "mojo"      : Canción bloqueada que se desbloquea acumulando Mojo / estrellas
 * - "uplay"     : Recompensa original de Uplay / Ubisoft Club
 * - "ps3-bonus" : Incluida en el disco de PS3 (en otras consolas fue DLC o Edición Especial)
 * - "regional"  : Exclusiva según la región del disco (PAL Europa / NTSC América)
 * - "dlc"       : DLC gratuito histórico de PS Store
 */

const GAMES_DATA = [
  {
    "id": "jd3",
    "shortName": "JD 3",
    "title": "Just Dance 3",
    "releaseDate": "Diciembre de 2011",
    "releaseNote": "El primero de la saga en PS3",
    "accent": "#ff1493",
    "accent2": "#00c8ff",
    "badgeText": "55 canciones (según región)",
    "ps3Summary": "Debut de la saga en PS3 con PlayStation Move. Como la versión de PS3 salió dos meses después sin tienda de DLC integrada como en Wii, incluyó en el disco varias canciones extra (como los bonus de Katy Perry y 4 temas que en Wii eran DLC).",
    "unlockGuide": "Sistema Mojo (debut): al bailar y ganar estrellas llenás la barra de Mojo y desbloqueás automáticamente canciones ocultas (Baby Zouk, Mamasita, The Master Blaster y Hungarian Dance No. 5), modos de juego y Mashups. Además, ingresando el código ↑ ↑ ↓ ↓ ← → ← → en la pantalla de título desbloqueás rutinas secretas como Barbra Streisand (Extreme).",
    "songs": [
      {
        "title": "...Baby One More Time",
        "artist": "The Girly Team",
        "coverOf": "Britney Spears",
        "year": 1998,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d3/Babyonemorequat_jd3_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20210930175117"
      },
      {
        "title": "Apache (Jump On It)",
        "artist": "The Sugarhill Gang",
        "year": 1981,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0d/Apache_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211212626"
      },
      {
        "title": "Are You Gonna Go My Way",
        "artist": "Lenny Kravitz",
        "year": 1993,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/66/Gonnagomyway_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211203900"
      },
      {
        "title": "Baby Don't Stop Now",
        "artist": "Anja",
        "year": 2011,
        "unlockType": "ps3-bonus",
        "unlockInfo": "Incluida directamente en el disco de PS3 (originalmente era DLC pago en Wii). Disponible para jugar en PS3.",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a3/BabyDontStop_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240603154540"
      },
      {
        "title": "Baby Zouk",
        "artist": "Dr. Creole",
        "year": 2011,
        "unlockType": "mojo",
        "unlockInfo": "Canción desbloqueable por Mojo: bailá canciones y acumulá estrellas para subir de nivel tu barra de Mojo; es una de las primeras canciones secretas que se desbloquean automáticamente.",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/56/Babyzouk_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211213638"
      },
      {
        "title": "Barbra Streisand",
        "artist": "Duck Sauce",
        "year": 2010,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme",
          "howTo": "En la pantalla de título ingresá el código ↑ ↑ ↓ ↓ ← → ← → con la cruceta (D-Pad) del control, o continuá progresando en el medidor de Mojo."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/47/BarbraStreisand_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211024453"
      },
      {
        "title": "Beautiful Liar",
        "artist": "Countdown Mix Masters",
        "coverOf": "Beyoncé & Shakira",
        "year": 2007,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/86/Beautifulliar_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211212450"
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
        "alternate": {
          "name": "Dance Mashup",
          "howTo": "Se desbloquea automáticamente al acumular puntos Mojo jugando canciones."
        },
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
        "title": "Da Funk",
        "artist": "Daft Punk",
        "year": 1995,
        "unlockType": "base",
        "alternate": {
          "name": "Dance Mashup",
          "howTo": "Desbloqueable subiendo niveles en el sistema de Mojo."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/30/Dafunk_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211203343"
      },
      {
        "title": "Dance All Nite",
        "artist": "Anja",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e3/Givememore_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240603154246"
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
        "unlockType": "ps3-bonus",
        "unlockInfo": "Tema bonus incluido en la versión de PS3 / Edición Especial (originalmente exclusivo de tiendas Best Buy en otras consolas).",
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
        "title": "Gonna Make You Sweat (Everybody Dance Now)",
        "artist": "Sweat Invaders",
        "coverOf": "C+C Music Factory",
        "year": 1990,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3e/Gonnamake_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211202356"
      },
      {
        "title": "Hey Boy Hey Girl",
        "artist": "The Chemical Brothers",
        "year": 1999,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8e/Heyboy_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240603174640"
      },
      {
        "title": "Hungarian Dance No. 5",
        "artist": "Brahms by Just Dance Classical Orchestra",
        "year": 1869,
        "unlockType": "mojo",
        "unlockInfo": "Última canción desbloqueable del juego en PS3: seguí bailando y acumulando estrellas hasta completar los niveles de la barra de Mojo para desbloquearla.",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/fa/Hungariandance_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211213749"
      },
      {
        "title": "I Don't Feel Like Dancin'",
        "artist": "Scissor Sisters",
        "year": 2006,
        "unlockType": "base",
        "alternate": {
          "name": "Dance Mashup",
          "howTo": "Se desbloquea acumulando Mojo al ganar estrellas."
        },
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
        "artist": "KISS",
        "year": 1979,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Sweat",
          "howTo": "Se desbloquea automáticamente al progresar en la barra de Mojo."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8a/Iwasmade_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211212223"
      },
      {
        "title": "I'm So Excited",
        "artist": "The Pointer Sisters",
        "year": 1982,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e1/Imsoexcited_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211205846"
      },
      {
        "title": "Jamaican Dance",
        "artist": "Konshens",
        "year": 2011,
        "unlockType": "base",
        "alternate": {
          "name": "Dance Mashup",
          "howTo": "Se desbloquea subiendo de nivel con puntos Mojo."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b8/JamaicanDance_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200613004308"
      },
      {
        "title": "Jambo Mambo",
        "artist": "Olé Orquesta",
        "year": 2011,
        "unlockType": "ps3-bonus",
        "unlockInfo": "Incluida en el disco de PS3 desde el inicio (en Wii era DLC descargable).",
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
        "title": "Kurio ko uddah le jana",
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
        "title": "Let's Go to the Mall",
        "artist": "Robin Sparkles",
        "year": 2006,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3a/Tothemall_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220420195205"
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
        "unlockType": "mojo",
        "unlockInfo": "Canción desbloqueable por Mojo: se libera automáticamente al ganar estrellas y llenar la barra de Mojo jugando cualquier tema.",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c5/Mamasita_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211213906"
      },
      {
        "title": "Marcia Baila",
        "artist": "Les Rita Mitsouko",
        "year": 1985,
        "unlockType": "regional",
        "unlockInfo": "Exclusiva de la edición europea (PAL). No aparece en discos americanos (NTSC).",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/42/Marciabaila_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211024400"
      },
      {
        "title": "Night Boat to Cairo",
        "artist": "Madness",
        "year": 1979,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ec/Nightboat_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211205717"
      },
      {
        "title": "No Limit",
        "artist": "2 Unlimited",
        "year": 1993,
        "unlockType": "base",
        "alternate": {
          "name": "Dance Mashup",
          "howTo": "Desbloqueable al avanzar niveles en la barra de Mojo."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/62/Nolimit_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211024550"
      },
      {
        "title": "Party Rock Anthem",
        "artist": "LMFAO ft. Lauren Bennett & GoonRock",
        "year": 2011,
        "unlockType": "base",
        "alternate": {
          "name": "Dance Mashup",
          "howTo": "Desbloqueable subiendo niveles en la barra de Mojo."
        },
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
        "title": "Price Tag",
        "artist": "Jessie J ft. B.o.B",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/28/Pricetag_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211024058"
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
        "unlockType": "regional",
        "unlockInfo": "Exclusiva de la edición europea (PAL). No está incluida en el disco NTSC de América.",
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
        "artist": "Robbie Williams & Nicole Kidman",
        "year": 2001,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/68/Somethinstupid_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211213016"
      },
      {
        "title": "Soul Searchin'",
        "artist": "Groove Century",
        "year": 2011,
        "unlockType": "ps3-bonus",
        "unlockInfo": "Incluida directamente en la versión de PS3 (originalmente era DLC en Wii).",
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
        "unlockType": "ps3-bonus",
        "unlockInfo": "Bonus incluido en el disco de PS3 / Edición Especial (originalmente exclusiva promocional en otras consolas).",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/83/Teenagedream_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211043259"
      },
      {
        "title": "The Master Blaster",
        "artist": "Inspector Marceau",
        "year": 2011,
        "unlockType": "mojo",
        "unlockInfo": "Canción desbloqueable por Mojo: seguí bailando y sumando estrellas hasta alcanzar su nivel de recompensa en la barra de Mojo.",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3e/Masterblaster_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211213948"
      },
      {
        "title": "Think",
        "artist": "The London Theatre Orchestra & Cast",
        "coverOf": "Aretha Franklin",
        "year": 1968,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bc/Think_jd3_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20160827092748"
      },
      {
        "title": "This Is Halloween",
        "artist": "Danny Elfman",
        "year": 1993,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0f/Halloweenquat_jd3_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20191211213054"
      },
      {
        "title": "Tightrope (Solo Version)",
        "artist": "Janelle Monáe",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/28/Tightrope_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220420194957"
      },
      {
        "title": "Twist and Shake It",
        "artist": "The Girly Team",
        "year": 2011,
        "unlockType": "ps3-bonus",
        "unlockInfo": "Incluida nativamente en el disco de PS3 (en Wii se vendía como DLC).",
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
        "title": "Video Killed The Radio Star",
        "artist": "The Buggles",
        "year": 1979,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f3/Videokilled_jd3_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20160224021629"
      },
      {
        "title": "What You Waiting For?",
        "artist": "Gwen Stefani",
        "year": 2004,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d8/Whatyouwait_jd3_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20150930081557"
      }
    ]
  },
  {
    "id": "jd4",
    "shortName": "JD 4",
    "title": "Just Dance 4",
    "releaseDate": "Octubre de 2012",
    "releaseNote": "Ruleta de Regalos, Dance Quests y Batallas",
    "accent": "#ff2e97",
    "accent2": "#ffd000",
    "badgeText": "45 canciones",
    "ps3Summary": "Introdujo las Dance Quests (6 misiones por canción), el modo Batalla y la Ruleta de Regalos (Wheel of Gifts). Nota: la promoción de códigos de Cheetos (You Make Me Feel... y Brand New Start) fue exclusiva de Wii/Xbox 360 NTSC, no de PS3.",
    "unlockGuide": "Todas las canciones principales de tu región vienen disponibles desde el principio. Para desbloquear versiones Extreme, rutinas alternas, Mashups y Batallas tenés que ganar Mojo (100 por estrella + misiones Dance Quests) y girar la Ruleta de Regalos cada vez que subís de nivel.",
    "songs": [
      {
        "title": "(I've Had) The Time of My Life",
        "artist": "Bill Medley & Jennifer Warnes",
        "year": 1987,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/44/Thetimeofmylife_jd4_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20210111051615"
      },
      {
        "title": "Aserejé (The Ketchup Song)",
        "artist": "Las Ketchup",
        "year": 2002,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3a/Ketchupsong_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928224051"
      },
      {
        "title": "Beauty and a Beat",
        "artist": "Justin Bieber ft. Nicki Minaj",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/ff/Beautyandabeat_jd4_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170227143436"
      },
      {
        "title": "Beware of the Boys (Mundian To Bach Ke)",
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
        "alternate": {
          "name": "Versión Alterna (Uplay)",
          "howTo": "En PS3 se canjeaba mediante Uplay con puntos de cuenta Ubisoft. Como los servidores de Uplay en PS3 ya cerraron, hoy solo permanece disponible si fue canjeada previamente."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/82/Callmemaybe_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928064318"
      },
      {
        "title": "Can't Take My Eyes Off You",
        "artist": "Boys Town Gang",
        "year": 1982,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Wrestler",
          "howTo": "Se desbloquea al azar girando la Ruleta de Regalos (Wheel of Gifts) al subir de nivel con Mojo."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/81/Canttakemyeyes_jd4_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20181027224125"
      },
      {
        "title": "Cercavo Amore",
        "artist": "Emma",
        "year": 2012,
        "unlockType": "regional",
        "unlockInfo": "Exclusiva de la edición europea (PAL). No está incluida en el disco americano (NTSC).",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/33/Amore_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624174251"
      },
      {
        "title": "Crazy Little Thing",
        "artist": "Anja",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/2e/Sexylittlething_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240603200211"
      },
      {
        "title": "Crucified",
        "artist": "Army of Lovers",
        "year": 1991,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/fa/Crucifiedquat_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200625030250"
      },
      {
        "title": "Diggin' in the Dirt",
        "artist": "Stefanie Heinzmann",
        "year": 2012,
        "unlockType": "regional",
        "unlockInfo": "Exclusiva de la edición europea (PAL). No figura en el disco americano (NTSC).",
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
        "title": "Everybody Needs Somebody to Love",
        "artist": "Dancing Bros.",
        "coverOf": "The Blues Brothers",
        "year": 1980,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Hold My Hand",
          "howTo": "Desbloqueable girando la Ruleta de Regalos con puntos Mojo."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/11/Everybodyneeds_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928081438"
      },
      {
        "title": "Good Feeling",
        "artist": "Flo Rida",
        "year": 2011,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme",
          "howTo": "Ganá estrellas y completá Dance Quests para subir de nivel y desbloquearla en la Ruleta de Regalos."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/23/Goodfeeling_jdnow_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928091620"
      },
      {
        "title": "Good Girl",
        "artist": "Carrie Underwood",
        "year": 2012,
        "unlockType": "regional",
        "unlockInfo": "Exclusiva de la edición americana (NTSC). En Europa (PAL) solo llegó a estar disponible como DLC en PS Store.",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/64/Goodgirl_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928092207"
      },
      {
        "title": "Hit 'Em Up Style (Oops!)",
        "artist": "Blu Cantrell",
        "year": 2001,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f3/Hitemup_jdnow_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20180710205808"
      },
      {
        "title": "Hot For Me",
        "artist": "A.K.A",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a4/Hotforme_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240603201354"
      },
      {
        "title": "I Like It",
        "artist": "The Blackout Allstars",
        "year": 1994,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/54/ILikeItLike_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624175512"
      },
      {
        "title": "Istanbul (Not Constantinople)",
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
        "alternate": {
          "name": "Versión Line Dance",
          "howTo": "Desbloqueable en la Ruleta de Regalos acumulando Mojo."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1c/Jailhousequat_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624215446"
      },
      {
        "title": "Livin' la Vida Loca",
        "artist": "Ricky Martin",
        "year": 1999,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5d/Livinlavidaloca_jd4_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20180628004625"
      },
      {
        "title": "Love You Like a Love Song",
        "artist": "Selena Gomez & The Scene",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bf/Loveyoulike_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628140832"
      },
      {
        "title": "Make the Party (Don't Stop)",
        "artist": "Bunny Beatz",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c8/MakeTheParty_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240603200849"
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
        "title": "Oh No!",
        "artist": "Marina and the Diamonds",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/14/Ohno_jd4_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140929001640"
      },
      {
        "title": "On the Floor",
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
        "title": "Rock Lobster",
        "artist": "The B-52's",
        "year": 1978,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b5/Rocklobster_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140929011253"
      },
      {
        "title": "Rock N' Roll (Will Take You to the Mountain)",
        "artist": "Skrillex",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/ce/Rocknroll_jdnow_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140929011951"
      },
      {
        "title": "Run the Show",
        "artist": "Kat DeLuna ft. Busta Rhymes",
        "year": 2008,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme",
          "howTo": "Desbloqueable girando la Ruleta de Regalos al subir de nivel con Mojo."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/10/Runtheshow_cover%402x.jpg/revision/latest/scale-to-width-down/400?cb=20150816101809"
      },
      {
        "title": "So What",
        "artist": "P!nk",
        "year": 2008,
        "unlockType": "base",
        "alternate": {
          "name": "Versión On Stage",
          "howTo": "Desbloqueable girando la Ruleta de Regalos con Mojo."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/11/Sowhat_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140929020212"
      },
      {
        "title": "Some Catchin' Up to Do",
        "artist": "Sammy",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/94/Catchinup_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240603202207"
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
        "previewArtist": "Richard O'Brien",
        "year": 1975,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/23/Timewarpquat_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200205002304"
      },
      {
        "title": "Tribal Dance",
        "artist": "2 Unlimited",
        "year": 1993,
        "unlockType": "base",
        "alternate": {
          "name": "Versión With a Katana",
          "howTo": "Se desbloquea girando la Ruleta de Regalos con puntos Mojo."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e8/Tribaldance_jd4_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140924210900"
      },
      {
        "title": "Umbrella",
        "artist": "Rihanna ft. Jay-Z",
        "year": 2007,
        "unlockType": "base",
        "alternate": {
          "name": "Versión With an Umbrella",
          "howTo": "Se desbloquea girando la Ruleta de Regalos acumulando Mojo."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ec/Umbrella_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20240603193640"
      },
      {
        "title": "We No Speak Americano",
        "artist": "Hit the Electro Beat",
        "coverOf": "Yolanda Be Cool & DCUP",
        "year": 2010,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6a/Americano_jd4_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140928055006"
      },
      {
        "title": "What Makes You Beautiful",
        "artist": "One Direction",
        "year": 2011,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme",
          "howTo": "Desbloqueable en la Ruleta de Regalos al subir de nivel ganando Mojo."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/20/Makesyoubeautifulquat_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20180627235644"
      },
      {
        "title": "Wild Wild West",
        "artist": "Will Smith",
        "year": 1999,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme",
          "howTo": "Desbloqueable girando la Ruleta de Regalos con puntos Mojo."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/70/WildWildWest_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20240603193338"
      },
      {
        "title": "You're the First, the Last, My Everything",
        "artist": "Barry White",
        "year": 1974,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9f/Yourethefirst_jd4_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20140924211045"
      }
    ]
  },
  {
    "id": "jd2014",
    "shortName": "JD 2014",
    "title": "Just Dance 2014",
    "releaseDate": "Octubre de 2013",
    "releaseNote": "Mojocoins gastables, On-Stage y World Dance Floor",
    "accent": "#7b2dff",
    "accent2": "#00b4ff",
    "badgeText": "48 canciones",
    "ps3Summary": "Renovó el sistema de desbloqueo eliminando el azar de la ruleta: ahora ganás Mojocoins por cada estrella que sacás y elegís exactamente qué rutina alterna, Extreme, Sweat, On-Stage o Mashup comprar.",
    "unlockGuide": "Todas las canciones base de tu región están desbloqueadas al iniciar. Usá tus Mojocoins dentro del selector de canción para comprar sus versiones alternas y Extreme. Dos extras (Fine China Mashup y Follow the Leader Sweat) requerían Uplay Units (servidores PS3 actualmente cerrados).",
    "songs": [
      {
        "title": "#thatPOWER",
        "artist": "will.i.am ft. Justin Bieber",
        "year": 2013,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme / On-Stage",
          "howTo": "Se compran directamente con Mojocoins (ganados al conseguir estrellas en cualquier canción)."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/81/Thatpower_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023046"
      },
      {
        "title": "99 Luftballons",
        "artist": "Rutschen Planeten",
        "coverOf": "Nena",
        "year": 1983,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e7/Luftballons_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216022818"
      },
      {
        "title": "Alfonso Signorini (Eroe Nazionale)",
        "artist": "Fedez",
        "year": 2013,
        "unlockType": "regional",
        "unlockInfo": "Exclusiva de la región europea/EMEA (PAL). En América (NTSC) no viene en disco.",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/07/Alfonso_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200110024917"
      },
      {
        "title": "Applause",
        "artist": "Lady Gaga",
        "year": 2013,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Oficial Alterna",
          "howTo": "Se compra desde el menú de la canción usando Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e0/Limagolf1_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023237"
      },
      {
        "title": "Aquarius/Let the Sunshine In",
        "artist": "The Sunlight Shakers",
        "coverOf": "The 5th Dimension",
        "year": 1969,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/66/Aquarius_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200110032337"
      },
      {
        "title": "Blame It on the Boogie",
        "artist": "Mick Jackson",
        "year": 1978,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/62/Blameit_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220523145211"
      },
      {
        "title": "Blurred Lines",
        "artist": "Robin Thicke ft. Pharrell Williams",
        "year": 2013,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme",
          "howTo": "Comprala directamente con Mojocoins acumulados al bailar."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5b/Blurredlines_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200110023644"
      },
      {
        "title": "C'mon",
        "artist": "Ke$ha",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b6/Cmon_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216022857"
      },
      {
        "title": "Candy",
        "artist": "Robbie Williams",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ee/Candy_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220523144856"
      },
      {
        "title": "Careless Whisper",
        "artist": "George Michael",
        "year": 1984,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/75/Carelesswhisper_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216022905"
      },
      {
        "title": "Could You Be Loved",
        "artist": "Bob Marley",
        "year": 1980,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f7/Couldyoubeloved_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023521"
      },
      {
        "title": "Dançando",
        "artist": "Ivete Sangalo",
        "year": 2013,
        "unlockType": "regional",
        "unlockInfo": "Exclusiva de la edición americana/NCSA (NTSC). No incluida en el disco PAL.",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6b/Dancando_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240615103830"
      },
      {
        "title": "Danse (Pop Version)",
        "artist": "TAL",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/84/Danse_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023701"
      },
      {
        "title": "Feel So Right",
        "artist": "Imposs ft. Konshens",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/81/Feelsoright_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023227"
      },
      {
        "title": "Feel This Moment",
        "artist": "Pitbull ft. Christina Aguilera",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/2b/Feelthismoment_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023439"
      },
      {
        "title": "Fine China",
        "artist": "Chris Brown",
        "year": 2013,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme (Mojocoins) + Mashup (Uplay)",
          "howTo": "La versión Extreme se compra con Mojocoins en el juego. El Mashup costaba 30 Uplay Units (servidores Uplay cerrados en PS3)."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b8/Finechina_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200625011245"
      },
      {
        "title": "Flashdance... What a Feeling",
        "artist": "The Girly Team",
        "coverOf": "Irene Cara",
        "year": 1983,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d8/Whatafeeling_jd2014_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216022921"
      },
      {
        "title": "Follow the Leader",
        "artist": "Wisin & Yandel ft. Jennifer Lopez",
        "year": 2012,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Sweat (Uplay)",
          "howTo": "Costaba 40 Uplay Units en el menú Uplay. En PS3 los servidores de Uplay ya no están activos."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b7/Followtheleader_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023451"
      },
      {
        "title": "Gentleman",
        "artist": "PSY",
        "year": 2013,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Sweat",
          "howTo": "Se compra con Mojocoins en el selector de la canción."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d8/Gentleman_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023010"
      },
      {
        "title": "Get Lucky",
        "artist": "Daft Punk ft. Pharrell Williams",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3c/Getlucky_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220507153014"
      },
      {
        "title": "Ghostbusters",
        "artist": "Ray Parker Jr.",
        "year": 1984,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Sweat",
          "howTo": "Se desbloquea gastando Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c6/Ghostbusters_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023034"
      },
      {
        "title": "Gimme! Gimme! Gimme! (A Man After Midnight)",
        "artist": "ABBA",
        "year": 1979,
        "unlockType": "base",
        "alternate": {
          "name": "Versión On-Stage",
          "howTo": "Se desbloquea comprándola con Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/4f/Gimmegimme_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023414"
      },
      {
        "title": "I Kissed a Girl",
        "artist": "Katy Perry",
        "year": 2008,
        "unlockType": "base",
        "alternate": {
          "name": "Versión On-Stage / Sweat",
          "howTo": "Disponibles para comprar con Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6d/Ikissed_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624234120"
      },
      {
        "title": "I Will Survive",
        "artist": "Gloria Gaynor",
        "year": 1978,
        "unlockType": "base",
        "alternate": {
          "name": "Versión On-Stage",
          "howTo": "Se compra directamente con Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e6/Iwillsurvive_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624233041"
      },
      {
        "title": "In the Summertime",
        "artist": "Mungo Jerry",
        "year": 1970,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/19/Summertime_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023309"
      },
      {
        "title": "Isidora",
        "artist": "Bog Bog Orkestar",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3d/Zagreb_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023606"
      },
      {
        "title": "It's You",
        "artist": "Duck Sauce",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/42/Itsyou_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220602223735"
      },
      {
        "title": "Just a Gigolo",
        "artist": "Louis Prima",
        "year": 1956,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/73/Gigolo_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023322"
      },
      {
        "title": "Just Dance",
        "artist": "Lady Gaga ft. Colby O'Donis",
        "year": 2008,
        "unlockType": "base",
        "alternate": {
          "name": "Versión On-Stage / Sweat",
          "howTo": "Se compran gastando Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a4/Justdance_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216022840"
      },
      {
        "title": "Kiss You",
        "artist": "One Direction",
        "year": 2013,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Sweat / 6-Player",
          "howTo": "Se desbloquean comprándolas con Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ea/Kissyou_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20180710080234"
      },
      {
        "title": "Limbo",
        "artist": "Daddy Yankee",
        "year": 2012,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Sweat",
          "howTo": "Desbloqueable con Mojocoins desde la canción."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5d/Limbo_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023105"
      },
      {
        "title": "Maria",
        "artist": "Ricky Martin",
        "year": 1995,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Sweat",
          "howTo": "Se desbloquea gastando Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f0/Maria_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023404"
      },
      {
        "title": "Miss Understood",
        "artist": "Sammie",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0f/Misunderstood_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200626004929"
      },
      {
        "title": "Moskau",
        "artist": "Dancing Bros.",
        "coverOf": "Dschinghis Khan",
        "year": 1979,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/21/Moskau_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023436"
      },
      {
        "title": "Nitro Bot",
        "artist": "Sentai Express",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6d/Robotrock_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023642"
      },
      {
        "title": "Pound the Alarm",
        "artist": "Nicki Minaj",
        "year": 2012,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme",
          "howTo": "Se compra con Mojocoins en el juego."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c7/Poundthealarm_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023144"
      },
      {
        "title": "Prince Ali",
        "artist": "Disney's Aladdin",
        "previewArtist": "Robin Williams",
        "year": 1992,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3f/Princeali_jd2014_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216022956"
      },
      {
        "title": "Rich Girl",
        "artist": "Gwen Stefani ft. Eve",
        "year": 2004,
        "unlockType": "base",
        "alternate": {
          "name": "Versión With a Chair",
          "howTo": "Se desbloquea comprándola con Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3d/Richgirl_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023559"
      },
      {
        "title": "She Wolf (Falling to Pieces)",
        "artist": "David Guetta ft. Sia",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/74/Shewolf_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220603043359"
      },
      {
        "title": "Starships",
        "artist": "Nicki Minaj",
        "year": 2012,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Charleston",
          "howTo": "Se desbloquea comprándola con Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0a/Starships_jd2014_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624225617"
      },
      {
        "title": "The Love Boat",
        "artist": "Frankie Bostello",
        "coverOf": "Jack Jones",
        "year": 1979,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/70/Loveboat_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023201"
      },
      {
        "title": "The Other Side",
        "artist": "Jason Derulo",
        "year": 2013,
        "unlockType": "regional",
        "unlockInfo": "Exclusiva en disco para América (NTSC). En Europa (PAL) solo salió como DLC.",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7b/Otherside_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023634"
      },
      {
        "title": "The Way",
        "artist": "Ariana Grande ft. Mac Miller",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d1/Theway_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023117"
      },
      {
        "title": "Troublemaker",
        "artist": "Olly Murs ft. Flo Rida",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/87/Troublemaker_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200626104623"
      },
      {
        "title": "Turn Up the Love",
        "artist": "Far East Movement ft. Cover Drive",
        "year": 2012,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Sumo",
          "howTo": "Se desbloquea comprándola con Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ed/Turnupthelove_jd2014_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023514"
      },
      {
        "title": "Where Have You Been",
        "artist": "Rihanna",
        "year": 2012,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme / On-Stage",
          "howTo": "Compralas directamente usando Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9f/Wherehaveyou_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023330"
      },
      {
        "title": "Wild",
        "artist": "Jessie J ft. Big Sean",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/87/Wild_jd2014_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023015"
      },
      {
        "title": "Y.M.C.A.",
        "artist": "Village People",
        "year": 1978,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ea/Ymca_jd2014_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023507"
      }
    ]
  },
  {
    "id": "jd2015",
    "shortName": "JD 2015",
    "title": "Just Dance 2015",
    "releaseDate": "Octubre de 2014",
    "releaseNote": "Mojocoins, Nitro Bot vía Uplay y Break Free gratis",
    "accent": "#00c9a7",
    "accent2": "#ff5c77",
    "badgeText": "44 canciones",
    "ps3Summary": "Mantiene el sistema de Mojocoins para desbloquear Mashups, rutinas alternas y avatares. Incluye el clásico regreso de Nitro Bot como premio Uplay y tuvo a Break Free de Ariana Grande como DLC gratuito en PS Store.",
    "unlockGuide": "Ganá Mojo completando canciones para desbloquear Mashups y rutinas alternas (Official, Fitness, Seated, Bollywood, etc.). Nitro Bot era canjeable vía Uplay y Break Free era descarga gratuita de PS Store (ambos servicios legacy de Ubisoft/PS3 ya están descontinuados o retirados).",
    "songs": [
      {
        "title": "4x4",
        "artist": "Miley Cyrus",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a6/4x4_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216031329"
      },
      {
        "title": "Addicted to You",
        "artist": "Avicii",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7f/Addictedtoyou_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216031423"
      },
      {
        "title": "Ain't No Mountain High Enough",
        "artist": "Marvin Gaye & Tammi Terrell",
        "year": 1967,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/2c/Nomountain_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216030917"
      },
      {
        "title": "Bad Romance",
        "artist": "Lady Gaga",
        "year": 2009,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Oficial Alterna",
          "howTo": "Se compra dentro del juego con Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/43/Badromance_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216031222"
      },
      {
        "title": "Bailando",
        "artist": "Enrique Iglesias ft. Descemer Bueno & Gente de Zona",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/65/Bailando_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216030826"
      },
      {
        "title": "Bang Bang",
        "artist": "Jessie J, Ariana Grande & Nicki Minaj",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6d/Balance_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200625174542"
      },
      {
        "title": "Best Song Ever",
        "artist": "One Direction",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f5/Bestsongever_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216031132"
      },
      {
        "title": "Birthday",
        "artist": "Katy Perry",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0c/Birthday_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624170747"
      },
      {
        "title": "Black Widow",
        "artist": "Iggy Azalea ft. Rita Ora",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0f/Blackwidow_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216030905"
      },
      {
        "title": "Break Free",
        "artist": "Ariana Grande ft. Zedd",
        "year": 2014,
        "unlockType": "dlc",
        "unlockInfo": "DLC gratuito en la PlayStation Store de PS3. Solo sigue jugable si ya fue descargada previamente en tu cuenta, ya que el DLC antiguo fue retirado de la tienda.",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/66/Breakfreedlc_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200118105600"
      },
      {
        "title": "Built for This",
        "artist": "Becky G",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1d/Builtforthis_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216030803"
      },
      {
        "title": "Burn",
        "artist": "Ellie Goulding",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/74/Burn_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216031437"
      },
      {
        "title": "Dark Horse",
        "artist": "Katy Perry",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/91/Darkhorse_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216030436"
      },
      {
        "title": "Diamonds",
        "artist": "Rihanna",
        "year": 2012,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Seated Dance",
          "howTo": "Desbloqueable gastando Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b8/Diamonds_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220704215056"
      },
      {
        "title": "Don't Worry Be Happy",
        "artist": "The Bench Men",
        "coverOf": "Bobby McFerrin",
        "year": 1988,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a1/Dontworry_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216030843"
      },
      {
        "title": "Epic Sirtaki",
        "artist": "The Bouzouki's",
        "year": 1964,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/29/Sirtaki_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216031332"
      },
      {
        "title": "Fatima",
        "artist": "Cheb Salama",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3f/Fatima_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216030945"
      },
      {
        "title": "Get Low",
        "artist": "Dillon Francis & DJ Snake",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c1/Getlow_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216030926"
      },
      {
        "title": "Happy",
        "artist": "Pharrell Williams",
        "year": 2013,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Sing Along",
          "howTo": "Desbloqueable con Mojocoins en el menú de la canción."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/52/Happy_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216030413"
      },
      {
        "title": "Holding Out for a Hero",
        "artist": "Bonnie Tyler",
        "year": 1984,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/2c/Holdingout_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200626110013"
      },
      {
        "title": "I Love It",
        "artist": "Icona Pop ft. Charli XCX",
        "year": 2012,
        "unlockType": "base",
        "alternate": {
          "name": "Versión On-Stage / Dance-Mash",
          "howTo": "Se compra con Mojocoins acumulados."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/14/Iloveit_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216030731"
      },
      {
        "title": "It's My Birthday",
        "artist": "will.i.am ft. Cody Wise",
        "year": 2014,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Bollywood",
          "howTo": "Desbloqueable gastando Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7b/Itsmybirthday_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216031417"
      },
      {
        "title": "Let It Go",
        "artist": "Disney's Frozen",
        "previewArtist": "Idina Menzel",
        "year": 2013,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Sing Along",
          "howTo": "Desbloqueable con Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7b/Letitgo_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200118091632"
      },
      {
        "title": "Love Is All",
        "artist": "The Sunlight Shakers",
        "coverOf": "Roger Glover",
        "year": 1974,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/25/Loveisall_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216030449"
      },
      {
        "title": "Love Me Again",
        "artist": "John Newman",
        "year": 2013,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/12/Lovemeagain_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220417032136"
      },
      {
        "title": "Macarena (Bayside Boys Mix)",
        "artist": "The Girly Team",
        "coverOf": "Los Del Río",
        "year": 1995,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/53/Macarena_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216030854"
      },
      {
        "title": "Mahna Mahna",
        "artist": "Frankie Bostello",
        "coverOf": "Piero Umiliani",
        "year": 1968,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3a/Mahna_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220704194500"
      },
      {
        "title": "Maps",
        "artist": "Maroon 5",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/be/Mad_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230213035114"
      },
      {
        "title": "Me and My Broken Heart",
        "artist": "Rixton",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/38/Brokenheart_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624232716"
      },
      {
        "title": "Never Can Say Goodbye",
        "artist": "Gloria Gaynor",
        "year": 1974,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/63/Nevercansay_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216031307"
      },
      {
        "title": "Nitro Bot",
        "artist": "Sentai Express",
        "year": 2013,
        "unlockType": "uplay",
        "unlockInfo": "Canción desbloqueable por Uplay / Ubisoft Club: se canjeaba con Uplay Units desde el menú de Uplay. Hoy en PS3 los servidores de Uplay están cerrados, por lo que no se puede canjear online en consolas sin modificar.",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6d/Robotrock_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216023642"
      },
      {
        "title": "Only You (And You Alone)",
        "artist": "Love Letter",
        "coverOf": "The Platters",
        "year": 1955,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/dc/Onlyyou_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20210121143359"
      },
      {
        "title": "Papaoutai",
        "artist": "Stromae",
        "year": 2013,
        "unlockType": "base",
        "alternate": {
          "name": "Versión African Dance",
          "howTo": "Se compra con Mojocoins desde la canción."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/88/Papaoutai_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216031403"
      },
      {
        "title": "Problem",
        "artist": "Ariana Grande ft. Iggy Azalea & Big Sean",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/2e/Problem_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220704214813"
      },
      {
        "title": "She Looks So Perfect",
        "artist": "5 Seconds of Summer",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/22/Soperfect_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216031011"
      },
      {
        "title": "Speedy Gonzalez",
        "artist": "Los Pimientos Locos",
        "coverOf": "David Dante / Pat Boone",
        "year": 1962,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1b/Speedy_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216031432"
      },
      {
        "title": "Summer",
        "artist": "Calvin Harris",
        "year": 2014,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Fitness",
          "howTo": "Desbloqueable gastando Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ef/Summer_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624173546"
      },
      {
        "title": "Tetris",
        "artist": "Dancing Bros.",
        "year": 1984,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6f/Tetris_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624235145"
      },
      {
        "title": "The Fox (What Does the Fox Say?)",
        "artist": "Ylvis",
        "year": 2013,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Campfire Dance",
          "howTo": "Desbloqueable con Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f7/Thefox_jdu_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20201223122014"
      },
      {
        "title": "Till I Find You",
        "artist": "Austin Mahone",
        "year": 2014,
        "unlockType": "regional",
        "unlockInfo": "Exclusiva de la edición americana (NTSC). En Europa (PAL) no venía en el disco.",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3d/Findyou_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200625161119"
      },
      {
        "title": "Walk This Way",
        "artist": "Run-DMC & Aerosmith",
        "year": 1986,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Old School",
          "howTo": "Se compra dentro del juego con Mojocoins."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ee/Walkthisway_jd2015_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216030801"
      },
      {
        "title": "XMas Tree",
        "artist": "Bollywood Santa",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/23/Bollywoodxmas_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216031029"
      },
      {
        "title": "You Spin Me Round (Like a Record)",
        "artist": "Dead or Alive",
        "year": 1984,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/14/Spinmeround_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20220422215343"
      },
      {
        "title": "You're On My Mind",
        "artist": "Imposs ft. J. Perry",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e8/Onmymind_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20230216025327"
      }
    ]
  },
  {
    "id": "jd2016",
    "shortName": "JD 2016",
    "title": "Just Dance 2016",
    "releaseDate": "Octubre de 2015",
    "releaseNote": "Versión 7ª gen (PS Move, sin JD Unlimited)",
    "accent": "#ff6b00",
    "accent2": "#ff1e8e",
    "badgeText": "43 canciones",
    "ps3Summary": "En PS3 usa el motor de 7ª generación (solo PS Move y cámara PS Eye, sin app de celular ni Just Dance Unlimited). A diferencia de PS4/Xbox One, las rutinas alternas no se compran con Mojocoins caros sino que se desbloquean progresando naturalmente.",
    "unlockGuide": "En PS3 las rutinas alternas y Extreme se desbloquean jugando y logrando buenas puntuaciones (generalmente 5 estrellas en la versión clásica o bailando varias veces). Drop the Mambo originalmente figuraba como tema vinculado a Ubisoft Club en otras versiones, pero en PS3 viene integrada al progreso local.",
    "songs": [
      {
        "title": "All About That Bass",
        "artist": "Meghan Trainor",
        "year": 2014,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Flower & Bee",
          "howTo": "En PS3 se desbloquea jugando la versión clásica y progresando (alcanzando 5 estrellas / completando bailes)."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/40/Aboutthatbass_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208081852"
      },
      {
        "title": "Animals",
        "artist": "Martin Garrix",
        "year": 2013,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme",
          "howTo": "Se desbloquea en PS3 jugando y logrando 5 estrellas en la rutina clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/61/Animals_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313062452"
      },
      {
        "title": "Balkan Blast Remix",
        "artist": "Angry Birds",
        "previewArtist": "Ari Pulkkinen",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/86/Angrybirds_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208081936"
      },
      {
        "title": "Blame",
        "artist": "Calvin Harris ft. John Newman",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/50/Blame_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208082438"
      },
      {
        "title": "Born This Way",
        "artist": "Lady Gaga",
        "year": 2011,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Nerd",
          "howTo": "Desbloqueable en PS3 mediante progreso y estrellas en el juego."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d1/Bornthisway_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313063149"
      },
      {
        "title": "Boys (Summertime Love)",
        "artist": "The Lemon Cubes",
        "coverOf": "Sabrina",
        "year": 1987,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c8/Boysboys_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313063423"
      },
      {
        "title": "Chiwawa",
        "artist": "Wanko Ni Mero Mero",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6f/Chiwawa_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208082541"
      },
      {
        "title": "Circus",
        "artist": "Britney Spears",
        "year": 2008,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme",
          "howTo": "En PS3 se desbloquea al completar la canción clásica con 5 estrellas / progreso local."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6e/Circus_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313063620"
      },
      {
        "title": "Cool for the Summer",
        "artist": "Demi Lovato",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/70/Coolos_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208082714"
      },
      {
        "title": "Copacabana",
        "artist": "Frankie Bostello",
        "coverOf": "Barry Manilow",
        "year": 1978,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b1/Copacabana_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313064149"
      },
      {
        "title": "Drop the Mambo",
        "artist": "Diva Carmina",
        "year": 2015,
        "unlockType": "uplay",
        "unlockInfo": "Originalmente asociada a Ubisoft Club / desbloqueo especial en 8ª gen; en PS3 aparece en el listado y se libera mediante progreso local (si requería Ubisoft Club, tener en cuenta que los servidores PS3 cerraron).",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f5/Electromambo_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313064716"
      },
      {
        "title": "Fancy",
        "artist": "Iggy Azalea ft. Charli XCX",
        "year": 2014,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Indian",
          "howTo": "Se desbloquea en PS3 bailando y consiguiendo estrellas en la canción."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ec/Fancy_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208082835"
      },
      {
        "title": "Fun",
        "artist": "Pitbull ft. Chris Brown",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9b/Fun_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313064958"
      },
      {
        "title": "Gibberish",
        "artist": "MAX",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/52/Gibberish_cover%402x.jpg/revision/latest/scale-to-width-down/400?cb=20160209050915"
      },
      {
        "title": "Hangover (BaBaBa)",
        "artist": "Buraka Som Sistema",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/57/Hangover_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313065116"
      },
      {
        "title": "Heartbeat Song",
        "artist": "Kelly Clarkson",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d9/Heartbeat_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313065239"
      },
      {
        "title": "Hey Mama",
        "artist": "David Guetta ft. Nicki Minaj, Bebe Rexha & Afrojack",
        "year": 2015,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Geisha",
          "howTo": "Desbloqueable en PS3 avanzando con estrellas en la rutina clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/89/Heymama_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313065346"
      },
      {
        "title": "Hit the Road Jack",
        "artist": "Charles Percy",
        "coverOf": "Ray Charles",
        "year": 1961,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Line Dance",
          "howTo": "Desbloqueable en PS3 mediante progreso jugando la versión clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/60/Hittheroad_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208231338"
      },
      {
        "title": "I Gotta Feeling",
        "artist": "The Black Eyed Peas",
        "year": 2009,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Classroom",
          "howTo": "Desbloqueable en PS3 bailando la versión clásica y sumando estrellas."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/77/Igotafeeling_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208083150"
      },
      {
        "title": "I'm an Albatraoz",
        "artist": "AronChupa",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/95/Albatraoz_cover%402x.jpg/revision/latest/scale-to-width-down/400?cb=20160122021843"
      },
      {
        "title": "Ievan Polkka",
        "artist": "Hatsune Miku",
        "year": 2007,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ef/Levanpolkka_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313070232"
      },
      {
        "title": "Irish Meadow Dance",
        "artist": "O'Callaghan's Orchestra",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c8/Saintpatrick_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208083509"
      },
      {
        "title": "Junto a Ti",
        "artist": "Disney's Violetta",
        "previewArtist": "TINI",
        "year": 2012,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a7/Juntoati_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208083212"
      },
      {
        "title": "Kaboom Pow",
        "artist": "Nikki Yanofsky",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0d/Kaboompow_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628123841"
      },
      {
        "title": "Kool Kontact",
        "artist": "Glorious Black Belts",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f4/KungFunk_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208083251"
      },
      {
        "title": "Let's Groove",
        "artist": "Equinox Stars",
        "coverOf": "Earth, Wind & Fire",
        "year": 1981,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/34/Letsgroove_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313070434"
      },
      {
        "title": "Lights",
        "artist": "Ellie Goulding",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0c/Lights_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208083353"
      },
      {
        "title": "No Control",
        "artist": "One Direction",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/ca/Nocontrol_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208083410"
      },
      {
        "title": "Rabiosa",
        "artist": "Shakira ft. El Cata",
        "year": 2011,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Latin Fitness",
          "howTo": "Desbloqueable en PS3 progresando y consiguiendo estrellas en la canción."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c1/Rabiosa_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208083452"
      },
      {
        "title": "Same Old Love",
        "artist": "Selena Gomez",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/8f/Stargate_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20240615104103"
      },
      {
        "title": "Stadium Flow",
        "artist": "Imposs",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9f/Stadiumflow_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313070851"
      },
      {
        "title": "Stuck on a Feeling",
        "artist": "Prince Royce",
        "year": 2014,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/25/Stuckonafeeling_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313071321"
      },
      {
        "title": "Teacher",
        "artist": "Nick Jonas",
        "year": 2014,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Car",
          "howTo": "Desbloqueable en PS3 jugando y logrando estrellas en la versión clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/cd/Teacher_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313071510"
      },
      {
        "title": "The Choice Is Yours",
        "artist": "Darius Dante Van Dijk",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ee/Thechoice_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208083816"
      },
      {
        "title": "These Boots Are Made for Walkin'",
        "artist": "The Girly Team",
        "coverOf": "Nancy Sinatra",
        "year": 1966,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/36/Theseboots_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208083832"
      },
      {
        "title": "This Is How We Do",
        "artist": "Katy Perry",
        "year": 2014,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Aerobics",
          "howTo": "Se desbloquea en PS3 jugando la versión clásica y acumulando estrellas."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/94/Thisishow_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208083857"
      },
      {
        "title": "Under the Sea",
        "artist": "Disney's The Little Mermaid",
        "previewArtist": "Samuel E. Wright",
        "year": 1989,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/be/Underthesea_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208083936"
      },
      {
        "title": "Uptown Funk",
        "artist": "Mark Ronson ft. Bruno Mars",
        "year": 2014,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Tuxedo",
          "howTo": "Se desbloquea en PS3 progresando en el juego y ganando estrellas."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/44/Uptownfunk_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208083950"
      },
      {
        "title": "Want to Want Me",
        "artist": "Jason Derulo",
        "year": 2015,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Couple",
          "howTo": "Desbloqueable en PS3 al jugar y conseguir estrellas en la versión base."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/50/Wanttowantme_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200313071909"
      },
      {
        "title": "When the Rain Begins to Fall",
        "artist": "Sky Trucking",
        "coverOf": "Jermaine Jackson & Pia Zadora",
        "year": 1984,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/cd/Whentherain_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208084041"
      },
      {
        "title": "William Tell Overture",
        "artist": "Rossini",
        "year": 1829,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f3/Williamtell_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208084059"
      },
      {
        "title": "You Never Can Tell",
        "artist": "A. Caveman & The Backseats",
        "coverOf": "Chuck Berry",
        "year": 1964,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/86/Younevercan_jd2016_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208084110"
      },
      {
        "title": "You're the One That I Want",
        "artist": "Grease",
        "coverOf": "John Travolta & Olivia Newton-John",
        "year": 1978,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/95/Youretheone_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170208084124"
      }
    ]
  },
  {
    "id": "jd2017",
    "shortName": "JD 2017",
    "title": "Just Dance 2017",
    "releaseDate": "Octubre de 2016",
    "releaseNote": "41 temas + Recompensa Ubisoft Club",
    "accent": "#00b8d9",
    "accent2": "#7c3aed",
    "badgeText": "41 canciones",
    "ps3Summary": "Penúltimo título de la saga en PlayStation 3. Al igual que JD 2016, utiliza el motor clásico de 7ª generación sin Just Dance Unlimited ni app móvil, enfocado en juego offline con PS Move.",
    "unlockGuide": "En PS3 las rutinas alternas y Extreme se desbloquean de forma orgánica jugando las canciones base y sacando buenas puntuaciones (5 estrellas / partidas completadas). La canción 'Let Me Love You' era una recompensa de Ubisoft Club (servidores PS3 actualmente cerrados).",
    "songs": [
      {
        "title": "All About Us",
        "artist": "Jordan Fisher",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/11/Allaboutus_cover_generic_early.png/revision/latest/scale-to-width-down/400?cb=20200610010013"
      },
      {
        "title": "Bailar",
        "artist": "Deorro ft. Elvis Crespo",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7a/Bailar_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20170102220152"
      },
      {
        "title": "Bang",
        "artist": "Anitta",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/45/Bang_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161028111038"
      },
      {
        "title": "Bonbon",
        "artist": "Era Istrefi",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/85/Bonbon_cover%402x.jpg/revision/latest/scale-to-width-down/400?cb=20170909221331"
      },
      {
        "title": "Cake by the Ocean",
        "artist": "DNCE",
        "year": 2015,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Earphones",
          "howTo": "En PS3 se desbloquea jugando la versión clásica y logrando estrellas/progreso."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a6/Cakebytheocean_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161028111127"
      },
      {
        "title": "Can't Feel My Face",
        "artist": "The Weeknd",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bb/Cantfeelmyface_cover%402x.jpg/revision/latest/scale-to-width-down/400?cb=20170628120849"
      },
      {
        "title": "Carnaval Boom",
        "artist": "Latino Sunset",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/50/Samba_Cover_Generic.jpg/revision/latest/scale-to-width-down/400?cb=20180723114150"
      },
      {
        "title": "Cheap Thrills",
        "artist": "Sia ft. Sean Paul",
        "year": 2016,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Bollywood",
          "howTo": "Desbloqueable en PS3 jugando y obteniendo estrellas en la versión clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ed/Cheapthrills_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20161006135422"
      },
      {
        "title": "Cola Song",
        "artist": "INNA ft. J Balvin",
        "year": 2014,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Candy",
          "howTo": "Desbloqueable en PS3 mediante progreso y estrellas en el juego."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/49/Colasong_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161028111311"
      },
      {
        "title": "DADDY",
        "artist": "PSY ft. CL of 2NE1",
        "year": 2015,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Father/Son",
          "howTo": "Desbloqueable en PS3 jugando la versión clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6f/Daddy_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161028111529"
      },
      {
        "title": "Don't Stop Me Now",
        "artist": "Queen",
        "year": 1978,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Panda",
          "howTo": "Desbloqueable en PS3 al progresar y sumar estrellas en la canción."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e7/Dontstopme_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628080111"
      },
      {
        "title": "Don't Wanna Know",
        "artist": "Maroon 5 ft. Kendrick Lamar",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/42/RedMangoose_Cover_Generic.jpg/revision/latest/scale-to-width-down/400?cb=20161026045852"
      },
      {
        "title": "Dragostea Din Tei",
        "artist": "O-Zone",
        "year": 2003,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6c/Dragosteadintei_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20201011192118"
      },
      {
        "title": "El Tiki",
        "artist": "Maluma",
        "year": 2015,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Trio",
          "howTo": "Desbloqueable en PS3 mediante progreso y estrellas."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/66/Eltiki_cover%402x.jpg/revision/latest/scale-to-width-down/400?cb=20170216144802"
      },
      {
        "title": "Ghost in the Keys",
        "artist": "Halloween Thrills",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/be/Ghostinthekeys_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200314154854"
      },
      {
        "title": "Groove",
        "artist": "Jack & Jack",
        "year": 2015,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/cb/Groove_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161028111715"
      },
      {
        "title": "Hips Don't Lie",
        "artist": "Shakira ft. Wyclef Jean",
        "year": 2006,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Sumo",
          "howTo": "Desbloqueable en PS3 jugando la canción clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5a/Hips_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161028111738"
      },
      {
        "title": "I Love Rock 'N' Roll",
        "artist": "Fast Forward Highway",
        "coverOf": "Joan Jett & the Blackhearts",
        "year": 1975,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/36/ILoveRock_Cover_Generic.jpg/revision/latest/scale-to-width-down/400?cb=20171209235550"
      },
      {
        "title": "Into You",
        "artist": "Ariana Grande",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e1/Intoyou_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161028111828"
      },
      {
        "title": "La Bicicleta",
        "artist": "Carlos Vives & Shakira",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0e/Bicicleta_Cover_Generic.jpg/revision/latest/scale-to-width-down/400?cb=20171203132618"
      },
      {
        "title": "Last Christmas",
        "artist": "Santa Clones",
        "coverOf": "Wham!",
        "year": 1984,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/9a/Lastchristmas_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20180723102634"
      },
      {
        "title": "Lean On",
        "artist": "Major Lazer & DJ Snake ft. MØ",
        "year": 2015,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Scarf",
          "howTo": "Desbloqueable en PS3 completando la versión clásica con buenas estrellas."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/82/Leanon_cover%402x.jpg/revision/latest/scale-to-width-down/400?cb=20170628105200"
      },
      {
        "title": "Leila",
        "artist": "Cheb Salama",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/2f/Leila_cover_albumcoach.png/revision/latest/scale-to-width-down/400?cb=20200624224744"
      },
      {
        "title": "Let Me Love You",
        "artist": "DJ Snake ft. Justin Bieber",
        "year": 2016,
        "unlockType": "uplay",
        "unlockInfo": "Recompensa de Ubisoft Club: se desbloqueaba vinculando una cuenta de Ubisoft Club desde el juego. Como los servidores de Ubisoft para PS3 cerraron, hoy solo permanece disponible si ya se desbloqueó antes (o en versiones 7ª gen donde venía desbloqueada por defecto).",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/59/Blackmamba_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161117190631"
      },
      {
        "title": "Like I Would",
        "artist": "Zayn",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/46/Likeiwould_cover%402x.jpg/revision/latest/scale-to-width-down/400?cb=20170926101440"
      },
      {
        "title": "Little Swing",
        "artist": "AronChupa ft. Little Sis Nora",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/64/LittleSwingB_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20220215022844"
      },
      {
        "title": "Oishii Oishii",
        "artist": "Wanko Ni Mero Mero",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bf/Oishii_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161028112207"
      },
      {
        "title": "PoPiPo",
        "artist": "Hatsune Miku",
        "year": 2009,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/66/Popipo_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250208072301"
      },
      {
        "title": "RADICAL",
        "artist": "Dyro & Dannic",
        "year": 2014,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Helmet",
          "howTo": "Desbloqueable en PS3 jugando y logrando estrellas en la canción."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/bc/Radical_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628150444"
      },
      {
        "title": "Run the Night",
        "artist": "Gigi Rowe",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/ce/Runthenight_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161028112343"
      },
      {
        "title": "Scream & Shout",
        "artist": "will.i.am ft. Britney Spears",
        "year": 2012,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme",
          "howTo": "Desbloqueable en PS3 consiguiendo 5 estrellas en la rutina clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/46/Screamnshout_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161028112423"
      },
      {
        "title": "September",
        "artist": "Equinox Stars",
        "coverOf": "Earth, Wind & Fire",
        "year": 1978,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Disco Fitness",
          "howTo": "Desbloqueable en PS3 mediante progreso local."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6e/September_cover%402x.jpg/revision/latest/scale-to-width-down/400?cb=20161228104634"
      },
      {
        "title": "Single Ladies (Put a Ring on It)",
        "artist": "Beyoncé",
        "year": 2008,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/00/Singleladies_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161028112537"
      },
      {
        "title": "Sorry",
        "artist": "Justin Bieber",
        "year": 2015,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme",
          "howTo": "Desbloqueable en PS3 al conseguir 5 estrellas en la versión clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/fc/Sorry_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161028112605"
      },
      {
        "title": "Te Dominar",
        "artist": "Daya Luz",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/13/TeDominarB_Cover_AlbumCoach.png/revision/latest/scale-to-width-down/400?cb=20200610033151"
      },
      {
        "title": "Tico-Tico no Fubá",
        "artist": "The Frankie Bostello Orchestra",
        "year": 1917,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/80/Ticotico_cover%402x.jpg/revision/latest/scale-to-width-down/400?cb=20170216145138"
      },
      {
        "title": "Titanium",
        "artist": "David Guetta ft. Sia",
        "year": 2011,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/98/TitaniumB_Cover_Generic.png/revision/latest/scale-to-width-down/400?cb=20200610032707"
      },
      {
        "title": "Watch Me (Whip/Nae Nae)",
        "artist": "Silentó",
        "year": 2015,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Family Battle",
          "howTo": "Desbloqueable en PS3 jugando la rutina clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/ff/Naenae_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161028112829"
      },
      {
        "title": "What Is Love",
        "artist": "Ultraclub 90",
        "coverOf": "Haddaway",
        "year": 1993,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Car",
          "howTo": "Desbloqueable en PS3 avanzando con estrellas en el juego."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/36/Whatislove_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20161027092813"
      },
      {
        "title": "Wherever I Go",
        "artist": "OneRepublic",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0d/Whereverigo_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20161028113002"
      },
      {
        "title": "Worth It",
        "artist": "Fifth Harmony ft. Kid Ink",
        "year": 2015,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme Crew",
          "howTo": "Desbloqueable en PS3 logrando 5 estrellas en la rutina clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6d/Worthit_cover%402x.jpg/revision/latest/scale-to-width-down/400?cb=20170901162301"
      }
    ]
  },
  {
    "id": "jd2018",
    "shortName": "JD 2018",
    "title": "Just Dance 2018",
    "releaseDate": "Octubre de 2017",
    "releaseNote": "El último de la saga en PS3",
    "accent": "#ff007f",
    "accent2": "#6a00ff",
    "badgeText": "40 canciones",
    "ps3Summary": "El gran cierre de Just Dance (y el último juego publicado por Ubisoft) en PlayStation 3. Al usar la arquitectura de 7ª generación, NO tiene Gift Machine ni Just Dance Unlimited (por eso 'Thumbs' de Sabrina Carpenter y 'Just Mario' no están en PS3).",
    "unlockGuide": "¡Buenas noticias en PS3! Todas las 40 canciones principales —incluida 'All You Gotta Do (Is Just Dance)', que en PS4/Switch había que sacar de la Gift Machine— vienen desbloqueadas desde el minuto uno. Las rutinas alternas y Extreme se desbloquean jugando la canción clásica y sacando 5 estrellas / Superstar.",
    "songs": [
      {
        "title": "24K Magic",
        "artist": "Bruno Mars",
        "year": 2016,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme",
          "howTo": "En PS3 se desbloquea completando la rutina clásica con 5 estrellas / Superstar."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3a/24k_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20171003191223"
      },
      {
        "title": "All You Gotta Do (Is Just Dance)",
        "artist": "The Just Dance Band",
        "year": 2017,
        "unlockType": "ps3-bonus",
        "unlockInfo": "Diferencia clave en PS3: en PS4, Xbox One y Switch había que desbloquearla juntando stickers en la Gift Machine, pero en PS3 viene desbloqueada desde el principio.",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c3/Allyougotta_cover_generic_8thgen.png/revision/latest/scale-to-width-down/400?cb=20200217012750"
      },
      {
        "title": "Another One Bites the Dust",
        "artist": "Queen",
        "year": 1980,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Stunt",
          "howTo": "Desbloqueable en PS3 bailando la versión clásica y logrando estrellas."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/65/Anotherone_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200214212324"
      },
      {
        "title": "Automaton",
        "artist": "Jamiroquai",
        "year": 2017,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Tomato",
          "howTo": "Desbloqueable en PS3 jugando y progresando en la rutina clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/23/Automaton_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628061716"
      },
      {
        "title": "Bad Liar",
        "artist": "Selena Gomez",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/2d/Badliar_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200214204807"
      },
      {
        "title": "Beep Beep I'm a Sheep",
        "artist": "LilDeuceDeuce ft. BlackGryph0n & TomSka",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7f/Beepbeep_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200307041049"
      },
      {
        "title": "Blow Your Mind (Mwah)",
        "artist": "Dua Lipa",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/3c/Blowyourmind_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200214211747"
      },
      {
        "title": "Blue (Da Ba Dee)",
        "artist": "Hit the Electro Beat",
        "coverOf": "Eiffel 65",
        "year": 1998,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/5c/Blue_jd2018_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200217005120"
      },
      {
        "title": "Boom Boom",
        "artist": "Iggy Azalea ft. Zedd",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/d/d2/Copperhead_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200214203841"
      },
      {
        "title": "Bubble Pop!",
        "artist": "HyunA",
        "year": 2011,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Bubble Gum",
          "howTo": "Desbloqueable en PS3 completando la versión clásica con buenas estrellas."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/41/Bubblepop_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624011405"
      },
      {
        "title": "Carmen (Overture)",
        "artist": "Just Dance Orchestra",
        "coverOf": "Georges Bizet",
        "year": 1875,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/34/Carmen_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20171015184942"
      },
      {
        "title": "Chantaje",
        "artist": "Shakira ft. Maluma",
        "year": 2016,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Subway",
          "howTo": "Desbloqueable en PS3 bailando la versión clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/7f/Chantaje_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200218184102"
      },
      {
        "title": "Daddy Cool",
        "artist": "Groove Century",
        "coverOf": "Boney M.",
        "year": 1976,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/24/Daddycool_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628073249"
      },
      {
        "title": "Despacito",
        "artist": "Luis Fonsi & Daddy Yankee",
        "year": 2017,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme",
          "howTo": "En PS3 se desbloquea logrando 5 estrellas / Superstar en la rutina clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/b/b2/Despacito_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628070025"
      },
      {
        "title": "Dharma",
        "artist": "Headhunterz & KSHMR",
        "year": 2016,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Fight",
          "howTo": "Desbloqueable en PS3 jugando la versión clásica y sumando estrellas."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/7/75/Dharma_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624011600"
      },
      {
        "title": "Diggy",
        "artist": "Spencer Ludwig",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/cf/Diggy_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200214211406"
      },
      {
        "title": "Fight Club",
        "artist": "Lights",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/40/Sidewinder_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200214230003"
      },
      {
        "title": "Footloose",
        "artist": "Top Culture",
        "coverOf": "Kenny Loggins",
        "year": 1984,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Kids",
          "howTo": "Desbloqueable en PS3 mediante progreso jugando la canción."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0b/Footloose_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628080814"
      },
      {
        "title": "Got That",
        "artist": "Gigi Rowe",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/2d/Gotthat_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200217013048"
      },
      {
        "title": "How Far I'll Go",
        "artist": "Disney's Moana",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/3/38/Howfar_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200214232137"
      },
      {
        "title": "In the Hall of the Pixel King",
        "artist": "Dancing Bros.",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/aa/8bitretake_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200217012447"
      },
      {
        "title": "Instruction",
        "artist": "Jax Jones ft. Demi Lovato & Stefflon Don",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/18/Instruction_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200214210611"
      },
      {
        "title": "Itsy Bitsy Teenie Weenie Yellow Polkadot Bikini",
        "artist": "The Sunlight Shakers",
        "coverOf": "Brian Hyland",
        "year": 1960,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/2/2b/Itsybitsyretake_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200217012115"
      },
      {
        "title": "John Wayne",
        "artist": "Lady Gaga",
        "year": 2016,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme",
          "howTo": "En PS3 se desbloquea alcanzando 5 estrellas / Superstar en la versión clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/04/Johnw_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200214224913"
      },
      {
        "title": "Keep On Moving",
        "artist": "Michelle Delamor",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/8/83/Keepon_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628125013"
      },
      {
        "title": "Kissing Strangers",
        "artist": "DNCE ft. Nicki Minaj",
        "year": 2017,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Charleston",
          "howTo": "Desbloqueable en PS3 jugando y logrando estrellas en la versión clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/1/1e/Kissingstrangers_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200214224245"
      },
      {
        "title": "Love Ward",
        "artist": "Hatsune Miku",
        "year": 2009,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/0a/Loveward_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200214232457"
      },
      {
        "title": "Make It Jingle",
        "artist": "Big Freedia",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6b/Makeitjingle_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200628143249"
      },
      {
        "title": "Naughty Girl",
        "artist": "Beyoncé",
        "year": 2003,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/cd/Naughtygirl_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20171015184942"
      },
      {
        "title": "New Face",
        "artist": "PSY",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/a8/Newface_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200624230856"
      },
      {
        "title": "Risky Business",
        "artist": "Jorge Blanco",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/9/96/Riskybusiness_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20171015184955"
      },
      {
        "title": "Rockabye",
        "artist": "Clean Bandit ft. Sean Paul & Anne-Marie",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/5/59/Rockabye_jd2018_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20170928093331"
      },
      {
        "title": "Sayonara",
        "artist": "Wanko Ni Mero Mero",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/0/08/Sayonararetake_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20171015184956"
      },
      {
        "title": "Shape of You",
        "artist": "Ed Sheeran",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/4/4b/Shapeofyou_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200214210006"
      },
      {
        "title": "Side to Side",
        "artist": "Ariana Grande ft. Nicki Minaj",
        "year": 2016,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Cycling",
          "howTo": "Desbloqueable en PS3 jugando y obteniendo estrellas en la rutina clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/f/f7/Sideto_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200218183228"
      },
      {
        "title": "Slumber Party",
        "artist": "Britney Spears ft. Tinashe",
        "year": 2016,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/6/6b/Slumberparty_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200214204253"
      },
      {
        "title": "Swish Swish",
        "artist": "Katy Perry ft. Nicki Minaj",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/e1/Swishswish_cover_generic.jpg/revision/latest/scale-to-width-down/400?cb=20171018210623"
      },
      {
        "title": "The Way I Are (Dance with Somebody)",
        "artist": "Bebe Rexha ft. Lil Wayne",
        "year": 2017,
        "unlockType": "base",
        "cover": "https://static.wikia.nocookie.net/justdance/images/c/c5/Cottonmouth_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20250703095527"
      },
      {
        "title": "Tumbum",
        "artist": "Yemi Alade",
        "year": 2016,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Extreme",
          "howTo": "En PS3 se desbloquea logrando 5 estrellas / Superstar en la versión clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/e/ee/Tumbum_jd2018_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20201127205115"
      },
      {
        "title": "Waka Waka (This Time for Africa)",
        "artist": "Shakira",
        "year": 2010,
        "unlockType": "base",
        "alternate": {
          "name": "Versión Football",
          "howTo": "Desbloqueable en PS3 jugando y ganando estrellas en la rutina clásica."
        },
        "cover": "https://static.wikia.nocookie.net/justdance/images/a/ac/Wakawaka_cover_generic.png/revision/latest/scale-to-width-down/400?cb=20200217010336"
      }
    ]
  }
];
