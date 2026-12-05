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
    id: "jd3",
    shortName: "JD 3",
    title: "Just Dance 3",
    releaseDate: "Diciembre de 2011",
    releaseNote: "El primero de la saga en PS3",
    accent: "#ff1493",
    accent2: "#00c8ff",
    badgeText: "55 canciones (según región)",
    ps3Summary:
      "Debut de la saga en PS3 con PlayStation Move. Como la versión de PS3 salió dos meses después sin tienda de DLC integrada como en Wii, incluyó en el disco varias canciones extra (como los bonus de Katy Perry y 4 temas que en Wii eran DLC).",
    unlockGuide:
      "Sistema Mojo (debut): al bailar y ganar estrellas llenás la barra de Mojo y desbloqueás automáticamente canciones ocultas (Baby Zouk, Mamasita, The Master Blaster y Hungarian Dance No. 5), modos de juego y Mashups. Además, ingresando el código ↑ ↑ ↓ ↓ ← → ← → en la pantalla de título desbloqueás rutinas secretas como Barbra Streisand (Extreme).",
    songs: [
      { title: "...Baby One More Time", artist: "The Girly Team", coverOf: "Britney Spears", year: 1998, unlockType: "base" },
      { title: "Apache (Jump On It)", artist: "The Sugarhill Gang", year: 1981, unlockType: "base" },
      { title: "Are You Gonna Go My Way", artist: "Lenny Kravitz", year: 1993, unlockType: "base" },
      {
        title: "Baby Don't Stop Now",
        artist: "Anja",
        year: 2011,
        unlockType: "ps3-bonus",
        unlockInfo: "Incluida directamente en el disco de PS3 (originalmente era DLC pago en Wii). Disponible para jugar en PS3."
      },
      {
        title: "Baby Zouk",
        artist: "Dr. Creole",
        year: 2011,
        unlockType: "mojo",
        unlockInfo: "Canción desbloqueable por Mojo: bailá canciones y acumulá estrellas para subir de nivel tu barra de Mojo; es una de las primeras canciones secretas que se desbloquean automáticamente."
      },
      {
        title: "Barbra Streisand",
        artist: "Duck Sauce",
        year: 2010,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme",
          howTo: "En la pantalla de título ingresá el código ↑ ↑ ↓ ↓ ← → ← → con la cruceta (D-Pad) del control, o continuá progresando en el medidor de Mojo."
        }
      },
      { title: "Beautiful Liar", artist: "Countdown Mix Masters", coverOf: "Beyoncé & Shakira", year: 2007, unlockType: "base" },
      { title: "Boogie Wonderland", artist: "Groove Century", coverOf: "Earth, Wind & Fire", year: 1979, unlockType: "base" },
      { title: "Boom", artist: "Reggaeton Storm", coverOf: "MC Magico & Alex Wilson", year: 2005, unlockType: "base" },
      {
        title: "California Gurls",
        artist: "Katy Perry ft. Snoop Dogg",
        year: 2010,
        unlockType: "base",
        alternate: {
          name: "Dance Mashup",
          howTo: "Se desbloquea automáticamente al acumular puntos Mojo jugando canciones."
        }
      },
      { title: "Crazy Little Thing Called Love", artist: "Queen", year: 1979, unlockType: "base" },
      {
        title: "Da Funk",
        artist: "Daft Punk",
        year: 1995,
        unlockType: "base",
        alternate: {
          name: "Dance Mashup",
          howTo: "Desbloqueable subiendo niveles en el sistema de Mojo."
        }
      },
      { title: "Dance All Nite", artist: "Anja", year: 2011, unlockType: "base" },
      { title: "Dynamite", artist: "Taio Cruz", year: 2010, unlockType: "base" },
      {
        title: "E.T.",
        artist: "Katy Perry",
        year: 2011,
        unlockType: "ps3-bonus",
        unlockInfo: "Tema bonus incluido en la versión de PS3 / Edición Especial (originalmente exclusivo de tiendas Best Buy en otras consolas)."
      },
      { title: "Forget You", artist: "Cee Lo Green", year: 2010, unlockType: "base" },
      { title: "Giddy On Up (Giddy On Out)", artist: "Laura Bell Bundy", year: 2010, unlockType: "base" },
      { title: "Gonna Make You Sweat (Everybody Dance Now)", artist: "Sweat Invaders", coverOf: "C+C Music Factory", year: 1990, unlockType: "base" },
      { title: "Hey Boy Hey Girl", artist: "The Chemical Brothers", year: 1999, unlockType: "base" },
      {
        title: "Hungarian Dance No. 5",
        artist: "Brahms by Just Dance Classical Orchestra",
        year: 1869,
        unlockType: "mojo",
        unlockInfo: "Última canción desbloqueable del juego en PS3: seguí bailando y acumulando estrellas hasta completar los niveles de la barra de Mojo para desbloquearla."
      },
      {
        title: "I Don't Feel Like Dancin'",
        artist: "Scissor Sisters",
        year: 2006,
        unlockType: "base",
        alternate: {
          name: "Dance Mashup",
          howTo: "Se desbloquea acumulando Mojo al ganar estrellas."
        }
      },
      { title: "I Feel Love", artist: "Donna Summer", year: 1977, unlockType: "base" },
      {
        title: "I Was Made For Lovin' You",
        artist: "KISS",
        year: 1979,
        unlockType: "base",
        alternate: {
          name: "Versión Sweat",
          howTo: "Se desbloquea automáticamente al progresar en la barra de Mojo."
        }
      },
      { title: "I'm So Excited", artist: "The Pointer Sisters", year: 1982, unlockType: "base" },
      {
        title: "Jamaican Dance",
        artist: "Konshens",
        year: 2011,
        unlockType: "base",
        alternate: {
          name: "Dance Mashup",
          howTo: "Se desbloquea subiendo de nivel con puntos Mojo."
        }
      },
      {
        title: "Jambo Mambo",
        artist: "Olé Orquesta",
        year: 2011,
        unlockType: "ps3-bonus",
        unlockInfo: "Incluida en el disco de PS3 desde el inicio (en Wii era DLC descargable)."
      },
      { title: "Jump (For My Love)", artist: "Girls Aloud", year: 2003, unlockType: "base" },
      { title: "Kurio ko uddah le jana", artist: "Bollywood Rainbow", year: 1994, unlockType: "base" },
      { title: "Land of 1000 Dances", artist: "Wilson Pickett", year: 1966, unlockType: "base" },
      { title: "Let's Go to the Mall", artist: "Robin Sparkles", year: 2006, unlockType: "base" },
      { title: "Lollipop", artist: "MIKA", year: 2007, unlockType: "base" },
      {
        title: "Mamasita",
        artist: "Latino Sunset",
        year: 2011,
        unlockType: "mojo",
        unlockInfo: "Canción desbloqueable por Mojo: se libera automáticamente al ganar estrellas y llenar la barra de Mojo jugando cualquier tema."
      },
      {
        title: "Marcia Baila",
        artist: "Les Rita Mitsouko",
        year: 1985,
        unlockType: "regional",
        unlockInfo: "Exclusiva de la edición europea (PAL). No aparece en discos americanos (NTSC)."
      },
      { title: "Night Boat to Cairo", artist: "Madness", year: 1979, unlockType: "base" },
      {
        title: "No Limit",
        artist: "2 Unlimited",
        year: 1993,
        unlockType: "base",
        alternate: {
          name: "Dance Mashup",
          howTo: "Desbloqueable al avanzar niveles en la barra de Mojo."
        }
      },
      {
        title: "Party Rock Anthem",
        artist: "LMFAO ft. Lauren Bennett & GoonRock",
        year: 2011,
        unlockType: "base",
        alternate: {
          name: "Dance Mashup",
          howTo: "Desbloqueable subiendo niveles en la barra de Mojo."
        }
      },
      { title: "Pata Pata", artist: "African Ladies", coverOf: "Miriam Makeba", year: 1967, unlockType: "base" },
      { title: "Price Tag", artist: "Jessie J ft. B.o.B", year: 2011, unlockType: "base" },
      { title: "Promiscuous", artist: "Nelly Furtado ft. Timbaland", year: 2006, unlockType: "base" },
      { title: "Pump It", artist: "The Black Eyed Peas", year: 2006, unlockType: "base" },
      {
        title: "Satellite",
        artist: "Lena Meyer-Landrut",
        year: 2010,
        unlockType: "regional",
        unlockInfo: "Exclusiva de la edición europea (PAL). No está incluida en el disco NTSC de América."
      },
      { title: "She's Got Me Dancing", artist: "Tommy Sparks", year: 2009, unlockType: "base" },
      { title: "Somethin' Stupid", artist: "Robbie Williams & Nicole Kidman", year: 2001, unlockType: "base" },
      {
        title: "Soul Searchin'",
        artist: "Groove Century",
        year: 2011,
        unlockType: "ps3-bonus",
        unlockInfo: "Incluida directamente en la versión de PS3 (originalmente era DLC en Wii)."
      },
      { title: "Spectronizer", artist: "Sentai Express", year: 2011, unlockType: "base" },
      { title: "Take On Me", artist: "a-ha", year: 1985, unlockType: "base" },
      {
        title: "Teenage Dream",
        artist: "Katy Perry",
        year: 2010,
        unlockType: "ps3-bonus",
        unlockInfo: "Bonus incluido en el disco de PS3 / Edición Especial (originalmente exclusiva promocional en otras consolas)."
      },
      {
        title: "The Master Blaster",
        artist: "Inspector Marceau",
        year: 2011,
        unlockType: "mojo",
        unlockInfo: "Canción desbloqueable por Mojo: seguí bailando y sumando estrellas hasta alcanzar su nivel de recompensa en la barra de Mojo."
      },
      { title: "Think", artist: "The London Theatre Orchestra & Cast", coverOf: "Aretha Franklin", year: 1968, unlockType: "base" },
      { title: "This Is Halloween", artist: "Danny Elfman", year: 1993, unlockType: "base" },
      { title: "Tightrope (Solo Version)", artist: "Janelle Monáe", year: 2010, unlockType: "base" },
      {
        title: "Twist and Shake It",
        artist: "The Girly Team",
        year: 2011,
        unlockType: "ps3-bonus",
        unlockInfo: "Incluida nativamente en el disco de PS3 (en Wii se vendía como DLC)."
      },
      { title: "Venus", artist: "Bananarama", year: 1986, unlockType: "base" },
      { title: "Video Killed The Radio Star", artist: "The Buggles", year: 1979, unlockType: "base" },
      { title: "What You Waiting For?", artist: "Gwen Stefani", year: 2004, unlockType: "base" }
    ]
  },

  {
    id: "jd4",
    shortName: "JD 4",
    title: "Just Dance 4",
    releaseDate: "Octubre de 2012",
    releaseNote: "Ruleta de Regalos, Dance Quests y Batallas",
    accent: "#ff2e97",
    accent2: "#ffd000",
    badgeText: "45 canciones",
    ps3Summary:
      "Introdujo las Dance Quests (6 misiones por canción), el modo Batalla y la Ruleta de Regalos (Wheel of Gifts). Nota: la promoción de códigos de Cheetos (You Make Me Feel... y Brand New Start) fue exclusiva de Wii/Xbox 360 NTSC, no de PS3.",
    unlockGuide:
      "Todas las canciones principales de tu región vienen disponibles desde el principio. Para desbloquear versiones Extreme, rutinas alternas, Mashups y Batallas tenés que ganar Mojo (100 por estrella + misiones Dance Quests) y girar la Ruleta de Regalos cada vez que subís de nivel.",
    songs: [
      { title: "(I've Had) The Time of My Life", artist: "Bill Medley & Jennifer Warnes", year: 1987, unlockType: "base" },
      { title: "Aserejé (The Ketchup Song)", artist: "Las Ketchup", year: 2002, unlockType: "base" },
      { title: "Beauty and a Beat", artist: "Justin Bieber ft. Nicki Minaj", year: 2012, unlockType: "base" },
      { title: "Beware of the Boys (Mundian To Bach Ke)", artist: "Panjabi MC", year: 1998, unlockType: "base" },
      {
        title: "Call Me Maybe",
        artist: "Carly Rae Jepsen",
        year: 2011,
        unlockType: "base",
        alternate: {
          name: "Versión Alterna (Uplay)",
          howTo: "En PS3 se canjeaba mediante Uplay con puntos de cuenta Ubisoft. Como los servidores de Uplay en PS3 ya cerraron, hoy solo permanece disponible si fue canjeada previamente."
        }
      },
      {
        title: "Can't Take My Eyes Off You",
        artist: "Boys Town Gang",
        year: 1982,
        unlockType: "base",
        alternate: {
          name: "Versión Wrestler",
          howTo: "Se desbloquea al azar girando la Ruleta de Regalos (Wheel of Gifts) al subir de nivel con Mojo."
        }
      },
      {
        title: "Cercavo Amore",
        artist: "Emma",
        year: 2012,
        unlockType: "regional",
        unlockInfo: "Exclusiva de la edición europea (PAL). No está incluida en el disco americano (NTSC)."
      },
      { title: "Crazy Little Thing", artist: "Anja", year: 2012, unlockType: "base" },
      { title: "Crucified", artist: "Army of Lovers", year: 1991, unlockType: "base" },
      {
        title: "Diggin' in the Dirt",
        artist: "Stefanie Heinzmann",
        year: 2012,
        unlockType: "regional",
        unlockInfo: "Exclusiva de la edición europea (PAL). No figura en el disco americano (NTSC)."
      },
      { title: "Disturbia", artist: "Rihanna", year: 2008, unlockType: "base" },
      {
        title: "Everybody Needs Somebody to Love",
        artist: "Dancing Bros.",
        coverOf: "The Blues Brothers",
        year: 1980,
        unlockType: "base",
        alternate: {
          name: "Versión Hold My Hand",
          howTo: "Desbloqueable girando la Ruleta de Regalos con puntos Mojo."
        }
      },
      {
        title: "Good Feeling",
        artist: "Flo Rida",
        year: 2011,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme",
          howTo: "Ganá estrellas y completá Dance Quests para subir de nivel y desbloquearla en la Ruleta de Regalos."
        }
      },
      {
        title: "Good Girl",
        artist: "Carrie Underwood",
        year: 2012,
        unlockType: "regional",
        unlockInfo: "Exclusiva de la edición americana (NTSC). En Europa (PAL) solo llegó a estar disponible como DLC en PS Store."
      },
      { title: "Hit 'Em Up Style (Oops!)", artist: "Blu Cantrell", year: 2001, unlockType: "base" },
      { title: "Hot For Me", artist: "A.K.A", year: 2012, unlockType: "base" },
      { title: "I Like It", artist: "The Blackout Allstars", year: 1994, unlockType: "base" },
      { title: "Istanbul (Not Constantinople)", artist: "They Might Be Giants", year: 1990, unlockType: "base" },
      {
        title: "Jailhouse Rock",
        artist: "Elvis Presley",
        year: 1957,
        unlockType: "base",
        alternate: {
          name: "Versión Line Dance",
          howTo: "Desbloqueable en la Ruleta de Regalos acumulando Mojo."
        }
      },
      { title: "Livin' la Vida Loca", artist: "Ricky Martin", year: 1999, unlockType: "base" },
      { title: "Love You Like a Love Song", artist: "Selena Gomez & The Scene", year: 2011, unlockType: "base" },
      { title: "Make the Party (Don't Stop)", artist: "Bunny Beatz", year: 2012, unlockType: "base" },
      { title: "Maneater", artist: "Nelly Furtado", year: 2006, unlockType: "base" },
      { title: "Mas Que Nada", artist: "Sergio Mendes ft. The Black Eyed Peas", year: 2006, unlockType: "base" },
      { title: "Moves Like Jagger", artist: "Maroon 5 ft. Christina Aguilera", year: 2011, unlockType: "base" },
      { title: "Mr. Saxobeat", artist: "Alexandra Stan", year: 2010, unlockType: "base" },
      { title: "Never Gonna Give You Up", artist: "Rick Astley", year: 1987, unlockType: "base" },
      { title: "Oh No!", artist: "Marina and the Diamonds", year: 2010, unlockType: "base" },
      { title: "On the Floor", artist: "Jennifer Lopez ft. Pitbull", year: 2011, unlockType: "base" },
      { title: "Oops!... I Did It Again", artist: "The Girly Team", coverOf: "Britney Spears", year: 2000, unlockType: "base" },
      { title: "Rock Lobster", artist: "The B-52's", year: 1978, unlockType: "base" },
      { title: "Rock N' Roll (Will Take You to the Mountain)", artist: "Skrillex", year: 2010, unlockType: "base" },
      {
        title: "Run the Show",
        artist: "Kat DeLuna ft. Busta Rhymes",
        year: 2008,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme",
          howTo: "Desbloqueable girando la Ruleta de Regalos al subir de nivel con Mojo."
        }
      },
      {
        title: "So What",
        artist: "P!nk",
        year: 2008,
        unlockType: "base",
        alternate: {
          name: "Versión On Stage",
          howTo: "Desbloqueable girando la Ruleta de Regalos con Mojo."
        }
      },
      { title: "Some Catchin' Up to Do", artist: "Sammy", year: 2012, unlockType: "base" },
      { title: "Super Bass", artist: "Nicki Minaj", year: 2011, unlockType: "base" },
      { title: "Superstition", artist: "Stevie Wonder", year: 1972, unlockType: "base" },
      { title: "The Final Countdown", artist: "Europe", year: 1986, unlockType: "base" },
      { title: "Time Warp", artist: "Halloween Thrills", coverOf: "The Rocky Horror Picture Show", year: 1975, unlockType: "base" },
      {
        title: "Tribal Dance",
        artist: "2 Unlimited",
        year: 1993,
        unlockType: "base",
        alternate: {
          name: "Versión With a Katana",
          howTo: "Se desbloquea girando la Ruleta de Regalos con puntos Mojo."
        }
      },
      {
        title: "Umbrella",
        artist: "Rihanna ft. Jay-Z",
        year: 2007,
        unlockType: "base",
        alternate: {
          name: "Versión With an Umbrella",
          howTo: "Se desbloquea girando la Ruleta de Regalos acumulando Mojo."
        }
      },
      { title: "We No Speak Americano", artist: "Hit the Electro Beat", coverOf: "Yolanda Be Cool & DCUP", year: 2010, unlockType: "base" },
      {
        title: "What Makes You Beautiful",
        artist: "One Direction",
        year: 2011,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme",
          howTo: "Desbloqueable en la Ruleta de Regalos al subir de nivel ganando Mojo."
        }
      },
      {
        title: "Wild Wild West",
        artist: "Will Smith",
        year: 1999,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme",
          howTo: "Desbloqueable girando la Ruleta de Regalos con puntos Mojo."
        }
      },
      { title: "You're the First, the Last, My Everything", artist: "Barry White", year: 1974, unlockType: "base" }
    ]
  },

  {
    id: "jd2014",
    shortName: "JD 2014",
    title: "Just Dance 2014",
    releaseDate: "Octubre de 2013",
    releaseNote: "Mojocoins gastables, On-Stage y World Dance Floor",
    accent: "#7b2dff",
    accent2: "#00b4ff",
    badgeText: "48 canciones",
    ps3Summary:
      "Renovó el sistema de desbloqueo eliminando el azar de la ruleta: ahora ganás Mojocoins por cada estrella que sacás y elegís exactamente qué rutina alterna, Extreme, Sweat, On-Stage o Mashup comprar.",
    unlockGuide:
      "Todas las canciones base de tu región están desbloqueadas al iniciar. Usá tus Mojocoins dentro del selector de canción para comprar sus versiones alternas y Extreme. Dos extras (Fine China Mashup y Follow the Leader Sweat) requerían Uplay Units (servidores PS3 actualmente cerrados).",
    songs: [
      {
        title: "#thatPOWER",
        artist: "will.i.am ft. Justin Bieber",
        year: 2013,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme / On-Stage",
          howTo: "Se compran directamente con Mojocoins (ganados al conseguir estrellas en cualquier canción)."
        }
      },
      { title: "99 Luftballons", artist: "Rutschen Planeten", coverOf: "Nena", year: 1983, unlockType: "base" },
      {
        title: "Alfonso Signorini (Eroe Nazionale)",
        artist: "Fedez",
        year: 2013,
        unlockType: "regional",
        unlockInfo: "Exclusiva de la región europea/EMEA (PAL). En América (NTSC) no viene en disco."
      },
      {
        title: "Applause",
        artist: "Lady Gaga",
        year: 2013,
        unlockType: "base",
        alternate: {
          name: "Versión Oficial Alterna",
          howTo: "Se compra desde el menú de la canción usando Mojocoins."
        }
      },
      { title: "Aquarius/Let the Sunshine In", artist: "The Sunlight Shakers", coverOf: "The 5th Dimension", year: 1969, unlockType: "base" },
      { title: "Blame It on the Boogie", artist: "Mick Jackson", year: 1978, unlockType: "base" },
      {
        title: "Blurred Lines",
        artist: "Robin Thicke ft. Pharrell Williams",
        year: 2013,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme",
          howTo: "Comprala directamente con Mojocoins acumulados al bailar."
        }
      },
      { title: "C'mon", artist: "Ke$ha", year: 2013, unlockType: "base" },
      { title: "Candy", artist: "Robbie Williams", year: 2012, unlockType: "base" },
      { title: "Careless Whisper", artist: "George Michael", year: 1984, unlockType: "base" },
      { title: "Could You Be Loved", artist: "Bob Marley", year: 1980, unlockType: "base" },
      {
        title: "Dançando",
        artist: "Ivete Sangalo",
        year: 2013,
        unlockType: "regional",
        unlockInfo: "Exclusiva de la edición americana/NCSA (NTSC). No incluida en el disco PAL."
      },
      { title: "Danse (Pop Version)", artist: "TAL", year: 2013, unlockType: "base" },
      { title: "Feel So Right", artist: "Imposs ft. Konshens", year: 2013, unlockType: "base" },
      { title: "Feel This Moment", artist: "Pitbull ft. Christina Aguilera", year: 2013, unlockType: "base" },
      {
        title: "Fine China",
        artist: "Chris Brown",
        year: 2013,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme (Mojocoins) + Mashup (Uplay)",
          howTo: "La versión Extreme se compra con Mojocoins en el juego. El Mashup costaba 30 Uplay Units (servidores Uplay cerrados en PS3)."
        }
      },
      { title: "Flashdance... What a Feeling", artist: "The Girly Team", coverOf: "Irene Cara", year: 1983, unlockType: "base" },
      {
        title: "Follow the Leader",
        artist: "Wisin & Yandel ft. Jennifer Lopez",
        year: 2012,
        unlockType: "base",
        alternate: {
          name: "Versión Sweat (Uplay)",
          howTo: "Costaba 40 Uplay Units en el menú Uplay. En PS3 los servidores de Uplay ya no están activos."
        }
      },
      {
        title: "Gentleman",
        artist: "PSY",
        year: 2013,
        unlockType: "base",
        alternate: {
          name: "Versión Sweat",
          howTo: "Se compra con Mojocoins en el selector de la canción."
        }
      },
      { title: "Get Lucky", artist: "Daft Punk ft. Pharrell Williams", year: 2013, unlockType: "base" },
      {
        title: "Ghostbusters",
        artist: "Ray Parker Jr.",
        year: 1984,
        unlockType: "base",
        alternate: {
          name: "Versión Sweat",
          howTo: "Se desbloquea gastando Mojocoins."
        }
      },
      {
        title: "Gimme! Gimme! Gimme! (A Man After Midnight)",
        artist: "ABBA",
        year: 1979,
        unlockType: "base",
        alternate: {
          name: "Versión On-Stage",
          howTo: "Se desbloquea comprándola con Mojocoins."
        }
      },
      {
        title: "I Kissed a Girl",
        artist: "Katy Perry",
        year: 2008,
        unlockType: "base",
        alternate: {
          name: "Versión On-Stage / Sweat",
          howTo: "Disponibles para comprar con Mojocoins."
        }
      },
      {
        title: "I Will Survive",
        artist: "Gloria Gaynor",
        year: 1978,
        unlockType: "base",
        alternate: {
          name: "Versión On-Stage",
          howTo: "Se compra directamente con Mojocoins."
        }
      },
      { title: "In the Summertime", artist: "Mungo Jerry", year: 1970, unlockType: "base" },
      { title: "Isidora", artist: "Bog Bog Orkestar", year: 2013, unlockType: "base" },
      { title: "It's You", artist: "Duck Sauce", year: 2013, unlockType: "base" },
      { title: "Just a Gigolo", artist: "Louis Prima", year: 1956, unlockType: "base" },
      {
        title: "Just Dance",
        artist: "Lady Gaga ft. Colby O'Donis",
        year: 2008,
        unlockType: "base",
        alternate: {
          name: "Versión On-Stage / Sweat",
          howTo: "Se compran gastando Mojocoins."
        }
      },
      {
        title: "Kiss You",
        artist: "One Direction",
        year: 2013,
        unlockType: "base",
        alternate: {
          name: "Versión Sweat / 6-Player",
          howTo: "Se desbloquean comprándolas con Mojocoins."
        }
      },
      {
        title: "Limbo",
        artist: "Daddy Yankee",
        year: 2012,
        unlockType: "base",
        alternate: {
          name: "Versión Sweat",
          howTo: "Desbloqueable con Mojocoins desde la canción."
        }
      },
      {
        title: "Maria",
        artist: "Ricky Martin",
        year: 1995,
        unlockType: "base",
        alternate: {
          name: "Versión Sweat",
          howTo: "Se desbloquea gastando Mojocoins."
        }
      },
      { title: "Miss Understood", artist: "Sammie", year: 2013, unlockType: "base" },
      { title: "Moskau", artist: "Dancing Bros.", coverOf: "Dschinghis Khan", year: 1979, unlockType: "base" },
      { title: "Nitro Bot", artist: "Sentai Express", year: 2013, unlockType: "base" },
      {
        title: "Pound the Alarm",
        artist: "Nicki Minaj",
        year: 2012,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme",
          howTo: "Se compra con Mojocoins en el juego."
        }
      },
      { title: "Prince Ali", artist: "Disney's Aladdin", year: 1992, unlockType: "base" },
      {
        title: "Rich Girl",
        artist: "Gwen Stefani ft. Eve",
        year: 2004,
        unlockType: "base",
        alternate: {
          name: "Versión With a Chair",
          howTo: "Se desbloquea comprándola con Mojocoins."
        }
      },
      { title: "She Wolf (Falling to Pieces)", artist: "David Guetta ft. Sia", year: 2012, unlockType: "base" },
      {
        title: "Starships",
        artist: "Nicki Minaj",
        year: 2012,
        unlockType: "base",
        alternate: {
          name: "Versión Charleston",
          howTo: "Se desbloquea comprándola con Mojocoins."
        }
      },
      { title: "The Love Boat", artist: "Frankie Bostello", coverOf: "Jack Jones", year: 1979, unlockType: "base" },
      {
        title: "The Other Side",
        artist: "Jason Derulo",
        year: 2013,
        unlockType: "regional",
        unlockInfo: "Exclusiva en disco para América (NTSC). En Europa (PAL) solo salió como DLC."
      },
      { title: "The Way", artist: "Ariana Grande ft. Mac Miller", year: 2013, unlockType: "base" },
      { title: "Troublemaker", artist: "Olly Murs ft. Flo Rida", year: 2012, unlockType: "base" },
      {
        title: "Turn Up the Love",
        artist: "Far East Movement ft. Cover Drive",
        year: 2012,
        unlockType: "base",
        alternate: {
          name: "Versión Sumo",
          howTo: "Se desbloquea comprándola con Mojocoins."
        }
      },
      {
        title: "Where Have You Been",
        artist: "Rihanna",
        year: 2012,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme / On-Stage",
          howTo: "Compralas directamente usando Mojocoins."
        }
      },
      { title: "Wild", artist: "Jessie J ft. Big Sean", year: 2013, unlockType: "base" },
      { title: "Y.M.C.A.", artist: "Village People", year: 1978, unlockType: "base" }
    ]
  },

  {
    id: "jd2015",
    shortName: "JD 2015",
    title: "Just Dance 2015",
    releaseDate: "Octubre de 2014",
    releaseNote: "Mojocoins, Nitro Bot vía Uplay y Break Free gratis",
    accent: "#00c9a7",
    accent2: "#ff5c77",
    badgeText: "44 canciones",
    ps3Summary:
      "Mantiene el sistema de Mojocoins para desbloquear Mashups, rutinas alternas y avatares. Incluye el clásico regreso de Nitro Bot como premio Uplay y tuvo a Break Free de Ariana Grande como DLC gratuito en PS Store.",
    unlockGuide:
      "Ganá Mojo completando canciones para desbloquear Mashups y rutinas alternas (Official, Fitness, Seated, Bollywood, etc.). Nitro Bot era canjeable vía Uplay y Break Free era descarga gratuita de PS Store (ambos servicios legacy de Ubisoft/PS3 ya están descontinuados o retirados).",
    songs: [
      { title: "4x4", artist: "Miley Cyrus", year: 2013, unlockType: "base" },
      { title: "Addicted to You", artist: "Avicii", year: 2014, unlockType: "base" },
      { title: "Ain't No Mountain High Enough", artist: "Marvin Gaye & Tammi Terrell", year: 1967, unlockType: "base" },
      {
        title: "Bad Romance",
        artist: "Lady Gaga",
        year: 2009,
        unlockType: "base",
        alternate: {
          name: "Versión Oficial Alterna",
          howTo: "Se compra dentro del juego con Mojocoins."
        }
      },
      { title: "Bailando", artist: "Enrique Iglesias ft. Descemer Bueno & Gente de Zona", year: 2014, unlockType: "base" },
      { title: "Bang Bang", artist: "Jessie J, Ariana Grande & Nicki Minaj", year: 2014, unlockType: "base" },
      { title: "Best Song Ever", artist: "One Direction", year: 2013, unlockType: "base" },
      { title: "Birthday", artist: "Katy Perry", year: 2014, unlockType: "base" },
      { title: "Black Widow", artist: "Iggy Azalea ft. Rita Ora", year: 2014, unlockType: "base" },
      {
        title: "Break Free",
        artist: "Ariana Grande ft. Zedd",
        year: 2014,
        unlockType: "dlc",
        unlockInfo: "DLC gratuito en la PlayStation Store de PS3. Solo sigue jugable si ya fue descargada previamente en tu cuenta, ya que el DLC antiguo fue retirado de la tienda."
      },
      { title: "Built for This", artist: "Becky G", year: 2013, unlockType: "base" },
      { title: "Burn", artist: "Ellie Goulding", year: 2013, unlockType: "base" },
      { title: "Dark Horse", artist: "Katy Perry", year: 2013, unlockType: "base" },
      {
        title: "Diamonds",
        artist: "Rihanna",
        year: 2012,
        unlockType: "base",
        alternate: {
          name: "Versión Seated Dance",
          howTo: "Desbloqueable gastando Mojocoins."
        }
      },
      { title: "Don't Worry Be Happy", artist: "The Bench Men", coverOf: "Bobby McFerrin", year: 1988, unlockType: "base" },
      { title: "Epic Sirtaki", artist: "The Bouzouki's", year: 1964, unlockType: "base" },
      { title: "Fatima", artist: "Cheb Salama", year: 2014, unlockType: "base" },
      { title: "Get Low", artist: "Dillon Francis & DJ Snake", year: 2014, unlockType: "base" },
      {
        title: "Happy",
        artist: "Pharrell Williams",
        year: 2013,
        unlockType: "base",
        alternate: {
          name: "Versión Sing Along",
          howTo: "Desbloqueable con Mojocoins en el menú de la canción."
        }
      },
      { title: "Holding Out for a Hero", artist: "Bonnie Tyler", year: 1984, unlockType: "base" },
      {
        title: "I Love It",
        artist: "Icona Pop ft. Charli XCX",
        year: 2012,
        unlockType: "base",
        alternate: {
          name: "Versión On-Stage / Dance-Mash",
          howTo: "Se compra con Mojocoins acumulados."
        }
      },
      {
        title: "It's My Birthday",
        artist: "will.i.am ft. Cody Wise",
        year: 2014,
        unlockType: "base",
        alternate: {
          name: "Versión Bollywood",
          howTo: "Desbloqueable gastando Mojocoins."
        }
      },
      {
        title: "Let It Go",
        artist: "Disney's Frozen",
        year: 2013,
        unlockType: "base",
        alternate: {
          name: "Versión Sing Along",
          howTo: "Desbloqueable con Mojocoins."
        }
      },
      { title: "Love Is All", artist: "The Sunlight Shakers", coverOf: "Roger Glover", year: 1974, unlockType: "base" },
      { title: "Love Me Again", artist: "John Newman", year: 2013, unlockType: "base" },
      { title: "Macarena (Bayside Boys Mix)", artist: "The Girly Team", coverOf: "Los Del Río", year: 1995, unlockType: "base" },
      { title: "Mahna Mahna", artist: "Frankie Bostello", coverOf: "Piero Umiliani", year: 1968, unlockType: "base" },
      { title: "Maps", artist: "Maroon 5", year: 2014, unlockType: "base" },
      { title: "Me and My Broken Heart", artist: "Rixton", year: 2014, unlockType: "base" },
      { title: "Never Can Say Goodbye", artist: "Gloria Gaynor", year: 1974, unlockType: "base" },
      {
        title: "Nitro Bot",
        artist: "Sentai Express",
        year: 2013,
        unlockType: "uplay",
        unlockInfo: "Canción desbloqueable por Uplay / Ubisoft Club: se canjeaba con Uplay Units desde el menú de Uplay. Hoy en PS3 los servidores de Uplay están cerrados, por lo que no se puede canjear online en consolas sin modificar."
      },
      { title: "Only You (And You Alone)", artist: "Love Letter", coverOf: "The Platters", year: 1955, unlockType: "base" },
      {
        title: "Papaoutai",
        artist: "Stromae",
        year: 2013,
        unlockType: "base",
        alternate: {
          name: "Versión African Dance",
          howTo: "Se compra con Mojocoins desde la canción."
        }
      },
      { title: "Problem", artist: "Ariana Grande ft. Iggy Azalea & Big Sean", year: 2014, unlockType: "base" },
      { title: "She Looks So Perfect", artist: "5 Seconds of Summer", year: 2014, unlockType: "base" },
      { title: "Speedy Gonzalez", artist: "Los Pimientos Locos", coverOf: "David Dante / Pat Boone", year: 1962, unlockType: "base" },
      {
        title: "Summer",
        artist: "Calvin Harris",
        year: 2014,
        unlockType: "base",
        alternate: {
          name: "Versión Fitness",
          howTo: "Desbloqueable gastando Mojocoins."
        }
      },
      { title: "Tetris", artist: "Dancing Bros.", year: 1984, unlockType: "base" },
      {
        title: "The Fox (What Does the Fox Say?)",
        artist: "Ylvis",
        year: 2013,
        unlockType: "base",
        alternate: {
          name: "Versión Campfire Dance",
          howTo: "Desbloqueable con Mojocoins."
        }
      },
      {
        title: "Till I Find You",
        artist: "Austin Mahone",
        year: 2014,
        unlockType: "regional",
        unlockInfo: "Exclusiva de la edición americana (NTSC). En Europa (PAL) no venía en el disco."
      },
      {
        title: "Walk This Way",
        artist: "Run-DMC & Aerosmith",
        year: 1986,
        unlockType: "base",
        alternate: {
          name: "Versión Old School",
          howTo: "Se compra dentro del juego con Mojocoins."
        }
      },
      { title: "XMas Tree", artist: "Bollywood Santa", year: 2014, unlockType: "base" },
      { title: "You Spin Me Round (Like a Record)", artist: "Dead or Alive", year: 1984, unlockType: "base" },
      { title: "You're On My Mind", artist: "Imposs ft. J. Perry", year: 2014, unlockType: "base" }
    ]
  },

  {
    id: "jd2016",
    shortName: "JD 2016",
    title: "Just Dance 2016",
    releaseDate: "Octubre de 2015",
    releaseNote: "Versión 7ª gen (PS Move, sin JD Unlimited)",
    accent: "#ff6b00",
    accent2: "#ff1e8e",
    badgeText: "43 canciones",
    ps3Summary:
      "En PS3 usa el motor de 7ª generación (solo PS Move y cámara PS Eye, sin app de celular ni Just Dance Unlimited). A diferencia de PS4/Xbox One, las rutinas alternas no se compran con Mojocoins caros sino que se desbloquean progresando naturalmente.",
    unlockGuide:
      "En PS3 las rutinas alternas y Extreme se desbloquean jugando y logrando buenas puntuaciones (generalmente 5 estrellas en la versión clásica o bailando varias veces). Drop the Mambo originalmente figuraba como tema vinculado a Ubisoft Club en otras versiones, pero en PS3 viene integrada al progreso local.",
    songs: [
      {
        title: "All About That Bass",
        artist: "Meghan Trainor",
        year: 2014,
        unlockType: "base",
        alternate: {
          name: "Versión Flower & Bee",
          howTo: "En PS3 se desbloquea jugando la versión clásica y progresando (alcanzando 5 estrellas / completando bailes)."
        }
      },
      {
        title: "Animals",
        artist: "Martin Garrix",
        year: 2013,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme",
          howTo: "Se desbloquea en PS3 jugando y logrando 5 estrellas en la rutina clásica."
        }
      },
      { title: "Balkan Blast Remix", artist: "Angry Birds", year: 2015, unlockType: "base" },
      { title: "Blame", artist: "Calvin Harris ft. John Newman", year: 2014, unlockType: "base" },
      {
        title: "Born This Way",
        artist: "Lady Gaga",
        year: 2011,
        unlockType: "base",
        alternate: {
          name: "Versión Nerd",
          howTo: "Desbloqueable en PS3 mediante progreso y estrellas en el juego."
        }
      },
      { title: "Boys (Summertime Love)", artist: "The Lemon Cubes", coverOf: "Sabrina", year: 1987, unlockType: "base" },
      { title: "Chiwawa", artist: "Wanko Ni Mero Mero", year: 2015, unlockType: "base" },
      {
        title: "Circus",
        artist: "Britney Spears",
        year: 2008,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme",
          howTo: "En PS3 se desbloquea al completar la canción clásica con 5 estrellas / progreso local."
        }
      },
      { title: "Cool for the Summer", artist: "Demi Lovato", year: 2015, unlockType: "base" },
      { title: "Copacabana", artist: "Frankie Bostello", coverOf: "Barry Manilow", year: 1978, unlockType: "base" },
      {
        title: "Drop the Mambo",
        artist: "Diva Carmina",
        year: 2015,
        unlockType: "uplay",
        unlockInfo: "Originalmente asociada a Ubisoft Club / desbloqueo especial en 8ª gen; en PS3 aparece en el listado y se libera mediante progreso local (si requería Ubisoft Club, tener en cuenta que los servidores PS3 cerraron)."
      },
      {
        title: "Fancy",
        artist: "Iggy Azalea ft. Charli XCX",
        year: 2014,
        unlockType: "base",
        alternate: {
          name: "Versión Indian",
          howTo: "Se desbloquea en PS3 bailando y consiguiendo estrellas en la canción."
        }
      },
      { title: "Fun", artist: "Pitbull ft. Chris Brown", year: 2015, unlockType: "base" },
      { title: "Gibberish", artist: "MAX", year: 2015, unlockType: "base" },
      { title: "Hangover (BaBaBa)", artist: "Buraka Som Sistema", year: 2011, unlockType: "base" },
      { title: "Heartbeat Song", artist: "Kelly Clarkson", year: 2015, unlockType: "base" },
      {
        title: "Hey Mama",
        artist: "David Guetta ft. Nicki Minaj, Bebe Rexha & Afrojack",
        year: 2015,
        unlockType: "base",
        alternate: {
          name: "Versión Geisha",
          howTo: "Desbloqueable en PS3 avanzando con estrellas en la rutina clásica."
        }
      },
      {
        title: "Hit the Road Jack",
        artist: "Charles Percy",
        coverOf: "Ray Charles",
        year: 1961,
        unlockType: "base",
        alternate: {
          name: "Versión Line Dance",
          howTo: "Desbloqueable en PS3 mediante progreso jugando la versión clásica."
        }
      },
      {
        title: "I Gotta Feeling",
        artist: "The Black Eyed Peas",
        year: 2009,
        unlockType: "base",
        alternate: {
          name: "Versión Classroom",
          howTo: "Desbloqueable en PS3 bailando la versión clásica y sumando estrellas."
        }
      },
      { title: "I'm an Albatraoz", artist: "AronChupa", year: 2014, unlockType: "base" },
      { title: "Ievan Polkka", artist: "Hatsune Miku", year: 2007, unlockType: "base" },
      { title: "Irish Meadow Dance", artist: "O'Callaghan's Orchestra", year: 2015, unlockType: "base" },
      { title: "Junto a Ti", artist: "Disney's Violetta", year: 2012, unlockType: "base" },
      { title: "Kaboom Pow", artist: "Nikki Yanofsky", year: 2014, unlockType: "base" },
      { title: "Kool Kontact", artist: "Glorious Black Belts", year: 2015, unlockType: "base" },
      { title: "Let's Groove", artist: "Equinox Stars", coverOf: "Earth, Wind & Fire", year: 1981, unlockType: "base" },
      { title: "Lights", artist: "Ellie Goulding", year: 2011, unlockType: "base" },
      { title: "No Control", artist: "One Direction", year: 2014, unlockType: "base" },
      {
        title: "Rabiosa",
        artist: "Shakira ft. El Cata",
        year: 2011,
        unlockType: "base",
        alternate: {
          name: "Versión Latin Fitness",
          howTo: "Desbloqueable en PS3 progresando y consiguiendo estrellas en la canción."
        }
      },
      { title: "Same Old Love", artist: "Selena Gomez", year: 2015, unlockType: "base" },
      { title: "Stadium Flow", artist: "Imposs", year: 2015, unlockType: "base" },
      { title: "Stuck on a Feeling", artist: "Prince Royce", year: 2014, unlockType: "base" },
      {
        title: "Teacher",
        artist: "Nick Jonas",
        year: 2014,
        unlockType: "base",
        alternate: {
          name: "Versión Car",
          howTo: "Desbloqueable en PS3 jugando y logrando estrellas en la versión clásica."
        }
      },
      { title: "The Choice Is Yours", artist: "Darius Dante Van Dijk", year: 2015, unlockType: "base" },
      { title: "These Boots Are Made for Walkin'", artist: "The Girly Team", coverOf: "Nancy Sinatra", year: 1966, unlockType: "base" },
      {
        title: "This Is How We Do",
        artist: "Katy Perry",
        year: 2014,
        unlockType: "base",
        alternate: {
          name: "Versión Aerobics",
          howTo: "Se desbloquea en PS3 jugando la versión clásica y acumulando estrellas."
        }
      },
      { title: "Under the Sea", artist: "Disney's The Little Mermaid", year: 1989, unlockType: "base" },
      {
        title: "Uptown Funk",
        artist: "Mark Ronson ft. Bruno Mars",
        year: 2014,
        unlockType: "base",
        alternate: {
          name: "Versión Tuxedo",
          howTo: "Se desbloquea en PS3 progresando en el juego y ganando estrellas."
        }
      },
      {
        title: "Want to Want Me",
        artist: "Jason Derulo",
        year: 2015,
        unlockType: "base",
        alternate: {
          name: "Versión Couple",
          howTo: "Desbloqueable en PS3 al jugar y conseguir estrellas en la versión base."
        }
      },
      { title: "When the Rain Begins to Fall", artist: "Sky Trucking", coverOf: "Jermaine Jackson & Pia Zadora", year: 1984, unlockType: "base" },
      { title: "William Tell Overture", artist: "Rossini", year: 1829, unlockType: "base" },
      { title: "You Never Can Tell", artist: "A. Caveman & The Backseats", coverOf: "Chuck Berry", year: 1964, unlockType: "base" },
      { title: "You're the One That I Want", artist: "Grease", coverOf: "John Travolta & Olivia Newton-John", year: 1978, unlockType: "base" }
    ]
  },

  {
    id: "jd2017",
    shortName: "JD 2017",
    title: "Just Dance 2017",
    releaseDate: "Octubre de 2016",
    releaseNote: "41 temas + Recompensa Ubisoft Club",
    accent: "#00b8d9",
    accent2: "#7c3aed",
    badgeText: "41 canciones",
    ps3Summary:
      "Penúltimo título de la saga en PlayStation 3. Al igual que JD 2016, utiliza el motor clásico de 7ª generación sin Just Dance Unlimited ni app móvil, enfocado en juego offline con PS Move.",
    unlockGuide:
      "En PS3 las rutinas alternas y Extreme se desbloquean de forma orgánica jugando las canciones base y sacando buenas puntuaciones (5 estrellas / partidas completadas). La canción 'Let Me Love You' era una recompensa de Ubisoft Club (servidores PS3 actualmente cerrados).",
    songs: [
      { title: "All About Us", artist: "Jordan Fisher", year: 2016, unlockType: "base" },
      { title: "Bailar", artist: "Deorro ft. Elvis Crespo", year: 2016, unlockType: "base" },
      { title: "Bang", artist: "Anitta", year: 2015, unlockType: "base" },
      { title: "Bonbon", artist: "Era Istrefi", year: 2015, unlockType: "base" },
      {
        title: "Cake by the Ocean",
        artist: "DNCE",
        year: 2015,
        unlockType: "base",
        alternate: {
          name: "Versión Earphones",
          howTo: "En PS3 se desbloquea jugando la versión clásica y logrando estrellas/progreso."
        }
      },
      { title: "Can't Feel My Face", artist: "The Weeknd", year: 2015, unlockType: "base" },
      { title: "Carnaval Boom", artist: "Latino Sunset", year: 2016, unlockType: "base" },
      {
        title: "Cheap Thrills",
        artist: "Sia ft. Sean Paul",
        year: 2016,
        unlockType: "base",
        alternate: {
          name: "Versión Bollywood",
          howTo: "Desbloqueable en PS3 jugando y obteniendo estrellas en la versión clásica."
        }
      },
      {
        title: "Cola Song",
        artist: "INNA ft. J Balvin",
        year: 2014,
        unlockType: "base",
        alternate: {
          name: "Versión Candy",
          howTo: "Desbloqueable en PS3 mediante progreso y estrellas en el juego."
        }
      },
      {
        title: "DADDY",
        artist: "PSY ft. CL of 2NE1",
        year: 2015,
        unlockType: "base",
        alternate: {
          name: "Versión Father/Son",
          howTo: "Desbloqueable en PS3 jugando la versión clásica."
        }
      },
      {
        title: "Don't Stop Me Now",
        artist: "Queen",
        year: 1978,
        unlockType: "base",
        alternate: {
          name: "Versión Panda",
          howTo: "Desbloqueable en PS3 al progresar y sumar estrellas en la canción."
        }
      },
      { title: "Don't Wanna Know", artist: "Maroon 5 ft. Kendrick Lamar", year: 2016, unlockType: "base" },
      { title: "Dragostea Din Tei", artist: "O-Zone", year: 2003, unlockType: "base" },
      {
        title: "El Tiki",
        artist: "Maluma",
        year: 2015,
        unlockType: "base",
        alternate: {
          name: "Versión Trio",
          howTo: "Desbloqueable en PS3 mediante progreso y estrellas."
        }
      },
      { title: "Ghost in the Keys", artist: "Halloween Thrills", year: 2016, unlockType: "base" },
      { title: "Groove", artist: "Jack & Jack", year: 2015, unlockType: "base" },
      {
        title: "Hips Don't Lie",
        artist: "Shakira ft. Wyclef Jean",
        year: 2006,
        unlockType: "base",
        alternate: {
          name: "Versión Sumo",
          howTo: "Desbloqueable en PS3 jugando la canción clásica."
        }
      },
      { title: "I Love Rock 'N' Roll", artist: "Fast Forward Highway", coverOf: "Joan Jett & the Blackhearts", year: 1975, unlockType: "base" },
      { title: "Into You", artist: "Ariana Grande", year: 2016, unlockType: "base" },
      { title: "La Bicicleta", artist: "Carlos Vives & Shakira", year: 2016, unlockType: "base" },
      { title: "Last Christmas", artist: "Santa Clones", coverOf: "Wham!", year: 1984, unlockType: "base" },
      {
        title: "Lean On",
        artist: "Major Lazer & DJ Snake ft. MØ",
        year: 2015,
        unlockType: "base",
        alternate: {
          name: "Versión Scarf",
          howTo: "Desbloqueable en PS3 completando la versión clásica con buenas estrellas."
        }
      },
      { title: "Leila", artist: "Cheb Salama", year: 2016, unlockType: "base" },
      {
        title: "Let Me Love You",
        artist: "DJ Snake ft. Justin Bieber",
        year: 2016,
        unlockType: "uplay",
        unlockInfo: "Recompensa de Ubisoft Club: se desbloqueaba vinculando una cuenta de Ubisoft Club desde el juego. Como los servidores de Ubisoft para PS3 cerraron, hoy solo permanece disponible si ya se desbloqueó antes (o en versiones 7ª gen donde venía desbloqueada por defecto)."
      },
      { title: "Like I Would", artist: "Zayn", year: 2016, unlockType: "base" },
      { title: "Little Swing", artist: "AronChupa ft. Little Sis Nora", year: 2016, unlockType: "base" },
      { title: "Oishii Oishii", artist: "Wanko Ni Mero Mero", year: 2016, unlockType: "base" },
      { title: "PoPiPo", artist: "Hatsune Miku", year: 2009, unlockType: "base" },
      {
        title: "RADICAL",
        artist: "Dyro & Dannic",
        year: 2014,
        unlockType: "base",
        alternate: {
          name: "Versión Helmet",
          howTo: "Desbloqueable en PS3 jugando y logrando estrellas en la canción."
        }
      },
      { title: "Run the Night", artist: "Gigi Rowe", year: 2016, unlockType: "base" },
      {
        title: "Scream & Shout",
        artist: "will.i.am ft. Britney Spears",
        year: 2012,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme",
          howTo: "Desbloqueable en PS3 consiguiendo 5 estrellas en la rutina clásica."
        }
      },
      {
        title: "September",
        artist: "Equinox Stars",
        coverOf: "Earth, Wind & Fire",
        year: 1978,
        unlockType: "base",
        alternate: {
          name: "Versión Disco Fitness",
          howTo: "Desbloqueable en PS3 mediante progreso local."
        }
      },
      { title: "Single Ladies (Put a Ring on It)", artist: "Beyoncé", year: 2008, unlockType: "base" },
      {
        title: "Sorry",
        artist: "Justin Bieber",
        year: 2015,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme",
          howTo: "Desbloqueable en PS3 al conseguir 5 estrellas en la versión clásica."
        }
      },
      { title: "Te Dominar", artist: "Daya Luz", year: 2016, unlockType: "base" },
      { title: "Tico-Tico no Fubá", artist: "The Frankie Bostello Orchestra", year: 1917, unlockType: "base" },
      { title: "Titanium", artist: "David Guetta ft. Sia", year: 2011, unlockType: "base" },
      {
        title: "Watch Me (Whip/Nae Nae)",
        artist: "Silentó",
        year: 2015,
        unlockType: "base",
        alternate: {
          name: "Versión Family Battle",
          howTo: "Desbloqueable en PS3 jugando la rutina clásica."
        }
      },
      {
        title: "What Is Love",
        artist: "Ultraclub 90",
        coverOf: "Haddaway",
        year: 1993,
        unlockType: "base",
        alternate: {
          name: "Versión Car",
          howTo: "Desbloqueable en PS3 avanzando con estrellas en el juego."
        }
      },
      { title: "Wherever I Go", artist: "OneRepublic", year: 2016, unlockType: "base" },
      {
        title: "Worth It",
        artist: "Fifth Harmony ft. Kid Ink",
        year: 2015,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme Crew",
          howTo: "Desbloqueable en PS3 logrando 5 estrellas en la rutina clásica."
        }
      }
    ]
  },

  {
    id: "jd2018",
    shortName: "JD 2018",
    title: "Just Dance 2018",
    releaseDate: "Octubre de 2017",
    releaseNote: "El último de la saga en PS3",
    accent: "#ff007f",
    accent2: "#6a00ff",
    badgeText: "40 canciones",
    ps3Summary:
      "El gran cierre de Just Dance (y el último juego publicado por Ubisoft) en PlayStation 3. Al usar la arquitectura de 7ª generación, NO tiene Gift Machine ni Just Dance Unlimited (por eso 'Thumbs' de Sabrina Carpenter y 'Just Mario' no están en PS3).",
    unlockGuide:
      "¡Buenas noticias en PS3! Todas las 40 canciones principales —incluida 'All You Gotta Do (Is Just Dance)', que en PS4/Switch había que sacar de la Gift Machine— vienen desbloqueadas desde el minuto uno. Las rutinas alternas y Extreme se desbloquean jugando la canción clásica y sacando 5 estrellas / Superstar.",
    songs: [
      {
        title: "24K Magic",
        artist: "Bruno Mars",
        year: 2016,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme",
          howTo: "En PS3 se desbloquea completando la rutina clásica con 5 estrellas / Superstar."
        }
      },
      {
        title: "All You Gotta Do (Is Just Dance)",
        artist: "The Just Dance Band",
        year: 2017,
        unlockType: "ps3-bonus",
        unlockInfo: "Diferencia clave en PS3: en PS4, Xbox One y Switch había que desbloquearla juntando stickers en la Gift Machine, pero en PS3 viene desbloqueada desde el principio."
      },
      {
        title: "Another One Bites the Dust",
        artist: "Queen",
        year: 1980,
        unlockType: "base",
        alternate: {
          name: "Versión Stunt",
          howTo: "Desbloqueable en PS3 bailando la versión clásica y logrando estrellas."
        }
      },
      {
        title: "Automaton",
        artist: "Jamiroquai",
        year: 2017,
        unlockType: "base",
        alternate: {
          name: "Versión Tomato",
          howTo: "Desbloqueable en PS3 jugando y progresando en la rutina clásica."
        }
      },
      { title: "Bad Liar", artist: "Selena Gomez", year: 2017, unlockType: "base" },
      { title: "Beep Beep I'm a Sheep", artist: "LilDeuceDeuce ft. BlackGryph0n & TomSka", year: 2017, unlockType: "base" },
      { title: "Blow Your Mind (Mwah)", artist: "Dua Lipa", year: 2016, unlockType: "base" },
      { title: "Blue (Da Ba Dee)", artist: "Hit the Electro Beat", coverOf: "Eiffel 65", year: 1998, unlockType: "base" },
      { title: "Boom Boom", artist: "Iggy Azalea ft. Zedd", year: 2017, unlockType: "base" },
      {
        title: "Bubble Pop!",
        artist: "HyunA",
        year: 2011,
        unlockType: "base",
        alternate: {
          name: "Versión Bubble Gum",
          howTo: "Desbloqueable en PS3 completando la versión clásica con buenas estrellas."
        }
      },
      { title: "Carmen (Overture)", artist: "Just Dance Orchestra", coverOf: "Georges Bizet", year: 1875, unlockType: "base" },
      {
        title: "Chantaje",
        artist: "Shakira ft. Maluma",
        year: 2016,
        unlockType: "base",
        alternate: {
          name: "Versión Subway",
          howTo: "Desbloqueable en PS3 bailando la versión clásica."
        }
      },
      { title: "Daddy Cool", artist: "Groove Century", coverOf: "Boney M.", year: 1976, unlockType: "base" },
      {
        title: "Despacito",
        artist: "Luis Fonsi & Daddy Yankee",
        year: 2017,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme",
          howTo: "En PS3 se desbloquea logrando 5 estrellas / Superstar en la rutina clásica."
        }
      },
      {
        title: "Dharma",
        artist: "Headhunterz & KSHMR",
        year: 2016,
        unlockType: "base",
        alternate: {
          name: "Versión Fight",
          howTo: "Desbloqueable en PS3 jugando la versión clásica y sumando estrellas."
        }
      },
      { title: "Diggy", artist: "Spencer Ludwig", year: 2016, unlockType: "base" },
      { title: "Fight Club", artist: "Lights", year: 2017, unlockType: "base" },
      {
        title: "Footloose",
        artist: "Top Culture",
        coverOf: "Kenny Loggins",
        year: 1984,
        unlockType: "base",
        alternate: {
          name: "Versión Kids",
          howTo: "Desbloqueable en PS3 mediante progreso jugando la canción."
        }
      },
      { title: "Got That", artist: "Gigi Rowe", year: 2017, unlockType: "base" },
      { title: "How Far I'll Go", artist: "Disney's Moana", year: 2016, unlockType: "base" },
      { title: "In the Hall of the Pixel King", artist: "Dancing Bros.", year: 2017, unlockType: "base" },
      { title: "Instruction", artist: "Jax Jones ft. Demi Lovato & Stefflon Don", year: 2017, unlockType: "base" },
      { title: "Itsy Bitsy Teenie Weenie Yellow Polkadot Bikini", artist: "The Sunlight Shakers", coverOf: "Brian Hyland", year: 1960, unlockType: "base" },
      {
        title: "John Wayne",
        artist: "Lady Gaga",
        year: 2016,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme",
          howTo: "En PS3 se desbloquea alcanzando 5 estrellas / Superstar en la versión clásica."
        }
      },
      { title: "Keep On Moving", artist: "Michelle Delamor", year: 2017, unlockType: "base" },
      {
        title: "Kissing Strangers",
        artist: "DNCE ft. Nicki Minaj",
        year: 2017,
        unlockType: "base",
        alternate: {
          name: "Versión Charleston",
          howTo: "Desbloqueable en PS3 jugando y logrando estrellas en la versión clásica."
        }
      },
      { title: "Love Ward", artist: "Hatsune Miku", year: 2009, unlockType: "base" },
      { title: "Make It Jingle", artist: "Big Freedia", year: 2016, unlockType: "base" },
      { title: "Naughty Girl", artist: "Beyoncé", year: 2003, unlockType: "base" },
      { title: "New Face", artist: "PSY", year: 2017, unlockType: "base" },
      { title: "Risky Business", artist: "Jorge Blanco", year: 2017, unlockType: "base" },
      { title: "Rockabye", artist: "Clean Bandit ft. Sean Paul & Anne-Marie", year: 2016, unlockType: "base" },
      { title: "Sayonara", artist: "Wanko Ni Mero Mero", year: 2017, unlockType: "base" },
      { title: "Shape of You", artist: "Ed Sheeran", year: 2017, unlockType: "base" },
      {
        title: "Side to Side",
        artist: "Ariana Grande ft. Nicki Minaj",
        year: 2016,
        unlockType: "base",
        alternate: {
          name: "Versión Cycling",
          howTo: "Desbloqueable en PS3 jugando y obteniendo estrellas en la rutina clásica."
        }
      },
      { title: "Slumber Party", artist: "Britney Spears ft. Tinashe", year: 2016, unlockType: "base" },
      { title: "Swish Swish", artist: "Katy Perry ft. Nicki Minaj", year: 2017, unlockType: "base" },
      { title: "The Way I Are (Dance with Somebody)", artist: "Bebe Rexha ft. Lil Wayne", year: 2017, unlockType: "base" },
      {
        title: "Tumbum",
        artist: "Yemi Alade",
        year: 2016,
        unlockType: "base",
        alternate: {
          name: "Versión Extreme",
          howTo: "En PS3 se desbloquea logrando 5 estrellas / Superstar en la versión clásica."
        }
      },
      {
        title: "Waka Waka (This Time for Africa)",
        artist: "Shakira",
        year: 2010,
        unlockType: "base",
        alternate: {
          name: "Versión Football",
          howTo: "Desbloqueable en PS3 jugando y ganando estrellas en la rutina clásica."
        }
      }
    ]
  }
];
