# Noke Games

La portada pública de Noke Games está en https://nokegames.vercel.app/. El sitio es estático y funciona sin un paso de compilación.

## Inicio

- `index.html`, `studio.css` y `studio.mjs` contienen el inicio, las seis fichas con enlaces a GridMate, la tienda, el estudio, el contacto y los aportes.
- `studio-copy.mjs`, `labels.mjs` y `donation-copy.mjs` contienen los textos en 18 idiomas. Se mantiene el idioma en las rutas de la aplicación y se puede probar con `/?lang=es` o `/?lang=ar`.
- La marca de Noke procede del archivo del estudio. Se reutilizan la montaña de GridCoins, las portadas, los fondos y los emblemas de GridMate. La tipografía Montserrat incluye su licencia en `art/Montserrat-OFL.txt`.
- La ruta `/app/gridcoins` abre la tienda de GridMate. Los botones de StreamElements, Ceneka y Xsolla son aportes voluntarios independientes. No otorgan GridCoins ni beneficios.
- El archivo en `/archivo.html` conserva las publicaciones históricas y su aviso sobre promociones anteriores. Las direcciones antiguas con fragmentos de noticia se redirigen al artículo.

## Carrusel de juegos

`featured.mjs` toma los destinos y las fichas del catálogo. La imagen y «Jugar ahora» comparten destino e idioma. GridMate Chess abre el carrusel durante ocho segundos y los seis minijuegos se turnan cada seis segundos. Admite selección, deslizamiento, teclado y pausa. La rotación se detiene fuera de pantalla y con el puntero o el foco en un enlace de juego. Con movimiento reducido, comienza en pausa.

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
