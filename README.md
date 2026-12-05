# Solo Baila PS3

Web estática pensada para **GitHub Pages** (HTML, CSS y JavaScript puro, sin build ni dependencias) con el listado completo de canciones de los 7 juegos principales de **Just Dance** lanzados en **PlayStation 3**, con estilo inspirado en *Just Dance 2018*.

## Juegos incluidos

- **Just Dance 3** (diciembre de 2011 — el primero de la saga en PS3)
- **Just Dance 4** (octubre de 2012)
- **Just Dance 2014** (octubre de 2013)
- **Just Dance 2015** (octubre de 2014)
- **Just Dance 2016** (octubre de 2015)
- **Just Dance 2017** (octubre de 2016)
- **Just Dance 2018** (octubre de 2017 — el último en la consola)

*(No incluye Just Dance Kids).*

## Características

- **Separado por juego** con pestañas rápidas (y enlace directo por hash, ej. `#jd2018`).
- **Reproductor integrado en la página**: escuchá un adelanto oficial de 30 segundos de cada canción sin salir de la web (vía iTunes Search API con fallback a Deezer), con barra flotante, portada del álbum, progreso, volumen y botón de siguiente tema al azar.
- **Enlaces a YouTube** en cada canción para ver el gameplay (y enlace adicional cuando la canción tiene rutina alterna o *Extreme*).
- **Guía de desbloqueables para PS3**: indica qué canciones requieren **Mojo**, cuáles fueron recompensas de **Uplay / Ubisoft Club**, cuáles son **exclusivas regionales (PAL/NTSC)** o **bonus de PS3**, y cómo desbloquear sus rutinas alternas en 7ª generación.
- **Buscador instantáneo, filtros por tipo, selector aleatorio y modo claro/oscuro** (estilo menú *Just Dance 2018* / *Modo Club*).

## Publicar en GitHub Pages

1. Subí los cambios a la rama `main`.
2. En GitHub, andá a **Settings → Pages**.
3. En **Build and deployment**, elegí **Source: Deploy from a branch**, rama **`main`** y carpeta **`/ (root)`**.
4. Guardá los cambios y en unos minutos la web quedará publicada.
