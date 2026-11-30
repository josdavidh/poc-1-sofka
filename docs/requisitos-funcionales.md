# Requerimientos funcionales: "Al Revés"

Están basados en lo que la app hace hoy. Cada uno sigue la forma **El sistema debe + verbo + sobre qué + en qué condición**.

## Inicio y compatibilidad

- **RF-01.** El sistema debe mostrar la pantalla de inicio con el nombre del juego y sus reglas cuando el usuario abra la aplicación.
- **RF-02.** El sistema debe mostrar un aviso de incompatibilidad cuando el navegador no permita grabar audio.
- **RF-03.** El sistema debe impedir el inicio de la partida cuando el navegador no permita grabar audio.
- **RF-04.** El sistema debe mostrar la pantalla del Jugador A cuando el usuario pulse "Empezar".

## Jugador A

- **RF-05.** El sistema debe permitir escribir la frase secreta (hasta 120 caracteres) cuando el Jugador A esté en su pantalla.
- **RF-06.** El sistema debe solicitar permiso de uso del micrófono cuando un jugador pulse el botón de grabar por primera vez.
- **RF-07.** El sistema debe mostrar un mensaje de error cuando el usuario niegue el permiso del micrófono.
- **RF-08.** El sistema debe iniciar la grabación de audio cuando un jugador pulse el botón de grabar y no haya una grabación en curso.
- **RF-09.** El sistema debe mostrar el tiempo transcurrido de grabación mientras la grabación esté en curso.
- **RF-10.** El sistema debe detener la grabación cuando el jugador vuelva a pulsar el botón de grabar.
- **RF-11.** El sistema debe detener la grabación automáticamente cuando la grabación alcance 60 segundos.
- **RF-12.** El sistema debe reemplazar la grabación anterior cuando el jugador grabe de nuevo.
- **RF-13.** El sistema debe mostrar un mensaje de error cuando no pueda procesar una grabación.
- **RF-14.** El sistema debe reproducir la grabación del Jugador A en orden normal cuando el Jugador A pulse "Escuchar mi grabación".
- **RF-15.** El sistema debe habilitar el botón "Listo, pasar a B" cuando exista una frase secreta escrita y una grabación del Jugador A.
- **RF-16.** El sistema debe borrar la frase secreta del campo de texto cuando el Jugador A pulse "Listo, pasar a B".

## Cambio de jugador

- **RF-17.** El sistema debe mostrar la pantalla de traspaso "Pásale el celular a B" cuando el Jugador A termine su turno.
- **RF-18.** El sistema debe mostrar la pantalla del Jugador B cuando el usuario pulse "Soy B, empezar".

## Jugador B: imitación

- **RF-19.** El sistema debe reproducir la grabación del Jugador A en reversa cuando el Jugador B pulse "Escuchar al revés".
- **RF-20.** El sistema debe permitir repetir la reproducción en reversa sin límite mientras el Jugador B esté en el paso 1.
- **RF-21.** El sistema debe permitir grabar la imitación del Jugador B cuando el Jugador B pulse el botón de grabar.
- **RF-22.** El sistema debe habilitar el botón "Siguiente" cuando exista una grabación de imitación del Jugador B.

## Jugador B: adivinar

- **RF-23.** El sistema debe reproducir la imitación del Jugador B en reversa cuando el Jugador B pulse "Escuchar mi imitación al revés".
- **RF-24.** El sistema debe permitir volver a la pantalla de imitación cuando el Jugador B pulse "Volver a imitar".
- **RF-25.** El sistema debe habilitar el botón "Adivinar" cuando el campo de respuesta contenga texto.
- **RF-26.** El sistema debe enviar la respuesta del Jugador B cuando el jugador pulse "Adivinar" o la tecla Enter con el botón habilitado.

## Evaluación y resultado

- **RF-27.** El sistema debe comparar la respuesta con la frase secreta sin tener en cuenta mayúsculas, tildes, signos ni espacios cuando el Jugador B envíe su respuesta.
- **RF-28.** El sistema debe calcular el porcentaje de parecido entre la respuesta y la frase secreta cuando el Jugador B envíe su respuesta.
- **RF-29.** El sistema debe declarar ganador al Jugador B cuando el parecido sea igual o mayor al 80 %.
- **RF-30.** El sistema debe declarar perdedor al Jugador B cuando el parecido sea menor al 80 %.
- **RF-31.** El sistema debe mostrar la frase secreta, la respuesta del Jugador B y el porcentaje de parecido cuando se muestre el resultado.
- **RF-32.** El sistema debe reproducir la grabación original del Jugador A en orden normal cuando el usuario pulse "Escuchar el original de A" en la pantalla de resultado.
- **RF-33.** El sistema debe borrar las grabaciones, la frase y la respuesta, y volver a la pantalla del Jugador A cuando el usuario pulse "Jugar otra vez".

## Reproducción de audio

- **RF-34.** El sistema debe detener la reproducción en curso cuando el usuario vuelva a pulsar el mismo botón de reproducción.
- **RF-35.** El sistema debe detener cualquier reproducción en curso cuando el usuario cambie de pantalla o inicie una grabación.

## Instalación y datos

- **RF-36.** El sistema debe permitir instalar la aplicación en la pantalla de inicio cuando el usuario la abra desde un navegador móvil compatible.
- **RF-37.** El sistema debe cargar la interfaz desde la memoria del dispositivo cuando no haya conexión a internet y la app se haya abierto antes.
- **RF-38.** El sistema debe conservar las grabaciones solo en la memoria del dispositivo mientras dure la partida, sin enviarlas a ningún servidor.
