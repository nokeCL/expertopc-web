# Noke Games

La portada pública de Noke Games está en https://nokegames.vercel.app/. El sitio es estático y funciona sin un paso de compilación.

## Inicio

- `index.html`, `studio.css` y `studio.mjs` contienen la portada del estudio. Las seis fichas crema de `#minijuegos` y la vitrina de `#gridcoins` usan `menu.css`. Cada ficha enlaza al juego y su atributo `data-game` identifica la captura y la descripción completa en el carrusel.
- `menu.mjs` controla las seis colecciones de la vitrina con las flechas, el teclado y el gesto de deslizar. La pieza central y «Ver set» abren la colección seleccionada en GridMate. La ficha inicial Crown & Bone también funciona sin JavaScript.
- `studio-copy.mjs`, `menu-copy.mjs`, `labels.mjs` y `donation-copy.mjs` contienen los textos en 18 idiomas. Se mantiene el idioma en las rutas de la aplicación y se puede probar con `/?lang=es` o `/?lang=ar`.
- La marca de Noke procede del archivo del estudio. Las fichas y la vitrina usan escenas y piezas de GridMate en `art/` y `art/menu/`. La tipografía Montserrat incluye su licencia en `art/Montserrat-OFL.txt`.
- El pie `#redes` agrupa los cuatro perfiles oficiales de GridMate Chess. Los destinos e iconos proceden de `src/lib/local-coach/social-links.js` y `src/components/marketing/SocialLogo.jsx` de GridMate. El canal de Noke Games y la aplicación de Discord se enlazan aparte.
- La ruta `/app/gridcoins` abre la tienda de GridMate. Los botones de StreamElements, Ceneka y Xsolla son aportes voluntarios independientes. No otorgan GridCoins ni beneficios.
- El archivo en `/archivo.html` conserva las publicaciones históricas y su aviso sobre promociones anteriores. Las direcciones antiguas con fragmentos de noticia se redirigen al artículo.

## Carrusel de juegos

La cocina y la bandeja con papas son composiciones de ImageGen basadas en el emblema de Noke Games. Sus archivos WebP en `art/` tienen versiones pequeñas para celulares. El salón del estudio reutiliza `diner.webp` de SpinSheet. La pantalla y los controles de la bandeja siguen siendo HTML interactivo, con gestos en toda la bandeja. El movimiento de los fondos solo se activa cuando el navegador permite animaciones vinculadas al desplazamiento y el visitante no ha pedido reducir el movimiento.

`featured.mjs` toma los destinos y las fichas del catálogo. La imagen y «Jugar ahora» comparten destino e idioma. GridMate Chess abre el carrusel durante ocho segundos y los seis minijuegos se turnan cada seis segundos. Admite selección, deslizamiento, teclado y pausa. La rotación se detiene fuera de pantalla y con el puntero o el foco en un enlace de juego. Con movimiento reducido, comienza en pausa.

Las vistas de `art/previews` son capturas completas del carrusel anterior (`8238619`) sin borde ni controles. Cada una tiene una versión de 320 × 180 para la miniatura y otra de 1248 × 702. El carrusel espera a que una versión se pueda mostrar antes de cambiar el enlace y la escena. Si fallan ambas, usa la captura original de la partida.

Los WebP de las partidas provienen de los materiales del estudio en `chess/outputs`. Los originales se conservan en sus carpetas.

| Juego | Archivo original |
| --- | --- |
| GridMate Chess | `GridMate-Chess-013-Intl/studio/shots/328.png` |
| Damas | `GridMate-Chess-013-Intl/studio/games/0-15.png` |
| Pets Play Chess?! | `GridMate-Chess-013-Intl/studio/games/3-43.png` |
| Solitaire | `GridMate-Chess-013-Intl/studio/games/1-11.png` |
| Checkmate Move | `GridMate-Chess-013-Intl/studio/games/2-40.png` |
| Frontline Soldiers | `frontline-training/release/chrome-desktop-match.png` |
| La marcha del rey | `kings-march-preview/GamePix-Gameplay-10.png` |

## Contacto

El correo visible, el botón para copiar y el destino del formulario emplean la dirección de soporte oficial. Si cambia, actualizar también el destino en GridMate y confirmar el nuevo buzón en FormSubmit. La ruta de soporte de GridMate es `/app/feedback`.

El formulario hace un único POST por envío a FormSubmit. Un fallo, una solicitud de activación o una respuesta sin confirmar conservan los datos del formulario. El sitio no guarda el contenido en almacenamiento local. La respuesta del proveedor no acredita lectura ni entrega en bandeja.

## Pruebas

Ejecutar `node --test *.test.mjs` y servir el directorio por HTTP, por ejemplo con `python -m http.server 5186 --bind 127.0.0.1`. Para probar el formulario sin enviar correo real, interceptar las peticiones al proveedor y simular éxito, activación pendiente y error.

Para probar la carga del carrusel, limitar la velocidad de red, seleccionar la última miniatura y cambiar de juego antes de que termine la descarga. Comprobar que se mantengan sincronizados el título, la imagen y ambos enlaces. Al bloquear `/art/previews/*` deben seguir viéndose las capturas de las siete partidas.
