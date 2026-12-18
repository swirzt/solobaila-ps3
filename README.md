# Solo Baila PS3

Web estática pensada para **GitHub Pages** (HTML, CSS y JavaScript puro, sin build ni dependencias) con las canciones de **Just Dance** para **PlayStation 3**: los discos originales y los juegos que se agregan con mods. El diseño está inspirado en el menú de canciones de *Just Dance*.

En total son **914 canciones en 21 juegos**.

## Juegos incluidos

### Discos originales (316 canciones)

- **Just Dance 3** (diciembre de 2011, el primero de la saga en PS3)
- **Just Dance 4** (octubre de 2012)
- **Just Dance 2014** (octubre de 2013)
- **Just Dance 2015** (octubre de 2014)
- **Just Dance 2016** (octubre de 2015)
- **Just Dance 2017** (octubre de 2016)
- **Just Dance 2018** (octubre de 2017, el último disco oficial de la consola)

*(No incluye los discos de Just Dance Kids).*

### Mods por año (232 canciones)

Cada uno figura como un juego aparte: **Just Dance 2019** (60), **2020** (60), **2021** (61) y **2022** (51). Son mods hechos por Just Antonio (Lova) sobre Just Dance 2018.

### MOD Just Dance Unlimited (366 canciones)

Cada lista que se instala desde el disco de soporte figura como un juego más, porque para jugar sus canciones hay que salir e instalarla:

| Lista | Canciones |
|---|---|
| Just Dance 1 | 17 |
| Just Dance 2 | 50 |
| Just Dance 3 | 40 |
| Just Dance 4 | 48 |
| 2014-2015 DLC | 38 |
| Unlimited 2016-2018 | 72 |
| Unlimited 2019-2021 | 56 |
| Unlimited 2022 | 16 |
| ABBA | 14 |
| Kids | 15 |

## Características

- **Separado por juego** con pestañas rápidas y enlace directo por hash (ej. `#jd2018`, `#jd2021`, `#mod-abba`).
- **Aviso de canciones repetidas**: cada canción indica en qué otros juegos está (y con qué versión), para elegir la que quede más a mano sin cambiar de juego.
- **Datos de los mods**: versiones alternativas, Mashup, Fan, VIP y Double Rumble, y aviso en las canciones que no traen video.
- **Mi lista para jugar**: se agrupa por juego para cambiar de disco lo menos posible; se puede ordenar, copiar como texto, compartir por **WhatsApp** o con un **link directo** para abrir en otro dispositivo, y exportar/importar en `.json`.
- **Favoritas, ya jugadas y ocultas**, guardadas solo en el dispositivo (`localStorage`), con respaldo en `.json`.
- **Reproductor integrado**: adelanto de 30 segundos de cada canción (iTunes Search API con fallback a Deezer), con barra flotante, portada, progreso, volumen y tema al azar. Si no encuentra adelanto, lo avisa.
- **Enlaces a YouTube** en cada canción para ver el gameplay, y enlace adicional cuando tiene rutina alterna o *Extreme*.
- **Guía de desbloqueables de los discos originales**: qué canciones requieren **Mojo**, cuáles fueron recompensas de **Uplay / Ubisoft Club**, cuáles son **exclusivas regionales (PAL/NTSC)** o **bonus de PS3**, y cómo desbloquear sus rutinas alternas.
- **Buscador instantáneo, filtros por tipo, selector aleatorio y tema oscuro/claro**.

## Datos

| Archivo | Contenido |
|---|---|
| `songs.js` | Discos originales |
| `mod-songs.js` | Mods de 2019 a 2022 y listas de Unlimited |

El listado de los mods sale de los archivos instalados en la consola. Los años y las portadas vienen de la [wiki de Just Dance en Fandom](https://justdance.fandom.com/); las descripciones de los mods y los fallos conocidos, de la [wiki de mods de Just Dance](https://just-dance-mod.fandom.com/).

Cuando falta un dato se usa un valor por defecto: **"Año desconocido"** o una tapa de color con el título. Hoy no tienen portada *Better Call The Handyman*, *Fraggle Rock Theme*, *Just Mario* ni *Habibi Yaeni*; tampoco tienen año las tres primeras, *Sports 'Til I Drop* ni *Tales Of The Cauldron*.

### Agregar canciones

Cada canción es un objeto dentro de `songs` del juego que corresponda. Solo `title`, `artist` y `unlockType` son necesarios:

```js
{
  "title": "Calypso",
  "artist": "Luis Fonsi ft. Stefflon Don",
  "year": 2018,
  "unlockType": "base",
  "variant": "Alternativa", // opcional: rutina distinta de la clásica
  "noVideo": true,          // opcional: el mod no trae el video
  "note": "...",            // opcional: detalle o fallo conocido
  "cover": "https://..."    // opcional
}
```

Las repetidas se detectan solas por título y artista principal. Al cambiar un archivo `.js` o `.css`, subí el número de `?v=` en `index.html` para que los navegadores no usen la copia vieja.

## Compartir y buscadores

`index.html` tiene las etiquetas Open Graph y Twitter Card, los datos estructurados (JSON-LD) y las palabras clave; `robots.txt` y `sitemap.xml` permiten indexar el sitio. La imagen de vista previa es `og-image.png` (1200×630).

La cantidad de canciones y juegos está escrita a mano en esas etiquetas, en el texto de portada y en la imagen: si cambia el catálogo, hay que actualizarla.

## Publicar en GitHub Pages

1. Subí los cambios a la rama `main`.
2. En GitHub, andá a **Settings → Pages**.
3. En **Build and deployment**, elegí **Source: Deploy from a branch**, rama **`main`** y carpeta **`/ (root)`**.
4. Guardá los cambios y en unos minutos la web quedará publicada.
