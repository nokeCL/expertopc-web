# Noke Games

Sitio público y genérico del estudio independiente Noke Games.

Actualización GridMate 0.10: el anuncio vigente está en `#gridmate-010-news`, con los dos minijuegos, la campaña de Navidad, Frontline Soldiers, GridCoins y cuatro clasificaciones. `gridmate-release-010.mjs` comparte exactamente el texto de la app en los 18 idiomas. La portada Holly Grove aportada se conserva como PNG local. Los enlaces de GridMate usan `gridmatechess.com`; Checkmate Move en GamePix queda pendiente de su enlace oficial. Los artículos anteriores y el formulario de contacto se conservan.

## Etapas públicas de los proyectos

La sección de proyectos muestra una ruta común de cinco etapas para comunicar
avances grandes sin prometer fechas ni porcentajes:

1. Preproducción
2. Base jugable
3. Base online
4. Pruebas cerradas
5. Preparación de lanzamiento

Cada actualización debe cambiar, en conjunto, la etapa actual, el resumen de lo
que se está construyendo, el próximo hito y la fecha. Las barras y las fechas
están en `index.html`; los textos de los 18 idiomas están agrupados en
`progressTranslations`, dentro de `translations.mjs`.

## Formulario de contacto

El formulario usa FormSubmit y actualmente entrega los mensajes a
`nsantanajulio@gmail.com`. Para cambiar el destinatario basta con reemplazar ese
correo en el atributo `action` del formulario en `index.html`. FormSubmit pedirá
confirmar una vez el nuevo correo antes de comenzar a reenviar mensajes.

Los textos de la explicación sobre juegos hechos con intención y del formulario
están agrupados en `purposeContactTranslations`, dentro de `translations.mjs`.
