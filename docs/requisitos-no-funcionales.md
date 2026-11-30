# Requisitos no funcionales: "Al Revés"

Cada requisito indica una cifra, su unidad y la condición en que se cumple.

## Rendimiento

- **RNF-01.** La pantalla de inicio carga completa en menos de 2 s en el 95 % de los accesos, con una conexión móvil 4G (≈10 Mbps) y sin caché previa.
- **RNF-02.** La pantalla de inicio abre en menos de 3 s en el 95 % de los accesos cuando la app ya fue abierta antes y sus archivos están en la caché del dispositivo.
- **RNF-03.** El tamaño total de los archivos de la aplicación (HTML, CSS, JS, manifest e íconos) no supera los 100 KB en la primera descarga.
- **RNF-04.** La grabación queda procesada y lista para reproducirse en menos de 1 s después de detenerla, para grabaciones de hasta 60 s en un celular de gama media (≤ 4 años de antigüedad).
- **RNF-05.** La reproducción en reversa empieza en menos de 200 ms después de tocar el botón, para grabaciones de hasta 60 s.
- **RNF-06.** El cambio entre pantallas debe sentirse rápido y fluido para el usuario.
- **RNF-07.** La comparación entre la respuesta y la frase secreta se resuelve en menos de 50 ms con frases de hasta 120 caracteres.

## Capacidad

- **RNF-08.** Cada grabación admite una duración máxima de 60 s; al llegar a ese límite se detiene sola.
- **RNF-09.** La frase secreta y la respuesta aceptan como máximo 120 caracteres cada una.
- **RNF-10.** Durante una partida, la app ocupa menos de 50 MB de memoria del dispositivo con dos grabaciones de 60 s cargadas.

## Precisión del juego

- **RNF-11.** El jugador gana cuando el parecido entre la respuesta y la frase secreta es igual o mayor al 80 %, sin contar mayúsculas, tildes, signos ni espacios.
- **RNF-12.** El audio en reversa conserva el 100 % de las muestras de la grabación original, sin recortes ni cambios de velocidad.

## Compatibilidad

- **RNF-13.** La app funciona en el 100 % de sus pantallas en Chrome para Android 100 o superior y en Safari para iOS 15 o superior.
- **RNF-14.** La interfaz se ve completa sin scroll horizontal en pantallas de 320 px a 480 px de ancho, en orientación vertical.
- **RNF-15.** La app se puede instalar en la pantalla de inicio en 2 de 2 plataformas objetivo (Android y iOS), desde el navegador y sin tienda de aplicaciones.

## Usabilidad y accesibilidad

- **RNF-16.** Todos los botones principales miden como mínimo 44 × 44 px de área táctil en pantallas de celular.
- **RNF-17.** El texto principal tiene un contraste de al menos 3:1 con el fondo, según WCAG 2.1 AA, en todas las pantallas activas.
- **RNF-18.** Un jugador nuevo completa una partida en menos de 3 min sin instrucciones externas, solo con las reglas que muestra la pantalla de inicio.
- **RNF-19.** La app debe mostrar un botón en la pantalla de inicio para cambiar el idioma de la interfaz a inglés.

## Disponibilidad

- **RNF-20.** El sitio está disponible el 99,9 % del tiempo al mes, según el servicio de alojamiento de Netlify.
- **RNF-21.** La app abre y permite jugar partidas completas con 0 KB de conexión cuando ya se abrió antes en el mismo dispositivo.

## Seguridad y privacidad

- **RNF-22.** El 100 % de las conexiones al sitio usan HTTPS, porque el navegador lo exige para usar el micrófono.
- **RNF-23.** La app envía 0 bytes de audio o texto del juego a servidores externos durante cualquier partida.
- **RNF-24.** El 100 % de las grabaciones y frases se eliminan de la memoria al pulsar "Jugar otra vez" o al cerrar la app.
- **RNF-25.** La app guarda 0 cuentas de usuario y 0 datos personales en todo su funcionamiento.

## Mantenibilidad y despliegue

- **RNF-26.** La app usa 0 dependencias externas ni pasos de compilación, en todo el código fuente.
- **RNF-27.** Un cambio de código queda publicado en producción en menos de 2 min desde que se lanza el despliegue en Netlify.
- **RNF-28.** Los celulares que ya tienen la app instalada reciben la nueva versión en 1 apertura con conexión, después de cada despliegue.
