---
name: Elías Quintamar
description: Una guía de clasificados en papel de color, corregida con bolígrafo rojo
colors:
  amarillo: "#ffcf1a"
  blanco: "#e9ebe7"
  rosa: "#f6b3bf"
  celeste: "#a9d0ef"
  verde: "#a3dbb0"
  lila: "#cdc1f2"
  naranja: "#ffa968"
  hoja: "#fbfcfa"
  tinta: "#17140f"
  pluma: "#c4161c"
typography:
  titular:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "min(11.6vw, 19svh, 220px)"
    fontWeight: 660
    lineHeight: 0.86
    letterSpacing: "-0.04em"
  h2:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.35rem, 5.4vw, 5.25rem)"
    fontWeight: 640
    lineHeight: 0.96
    letterSpacing: "-0.035em"
  cuerpo:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 430
    lineHeight: 1.5
  mano:
    fontFamily: "Nothing You Could Do, Segoe Script, cursive"
    fontSize: "1.625rem"
    fontWeight: 400
    lineHeight: 1.15
rounded:
  control: "3px"
spacing:
  margen: "clamp(20px, 3.4vw, 60px)"
  seccion: "clamp(88px, 10vw, 156px)"
components:
  boton:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.hoja}"
    rounded: "{rounded.control}"
    padding: "0 28px"
    height: "56px"
  opcion:
    backgroundColor: "transparent"
    textColor: "{colors.tinta}"
    rounded: "{rounded.control}"
    padding: "8px 18px"
  opcion-elegida:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.hoja}"
  campo:
    backgroundColor: "{colors.hoja}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.control}"
    padding: "14px 18px"
---

## Overview

La página es una guía de clasificados: papel de color por sección, tinta negra, columnas de letra diminuta y un solo bolígrafo rojo. El rojo es siempre la mano de Elías. Señala, tacha o corrige; nunca decora.

## Colors

- **Papel** (`amarillo`, `blanco`, `rosa`, `celeste`, `lila`, `naranja`, `verde`): una sección, un papel, a sangre completa. La cabecera toma el color del papel que tiene debajo. El pie va en tinta con letra clara.
- **Color con significado**: `naranja` es la trampa y `verde` lo corregido. En la portada el papel pasa de amarillo a naranja al llegar a la cláusula y a verde al corregirla; la explicación en teléfono y la versión limpia del contrato usan los mismos dos.
- **`hoja`**: documentos y campos, lo que se puede leer de cerca o escribir.
- **`tinta`**: todo el texto y todos los controles.
- **`pluma`**: trazos y notas a mano. Sobre los papeles de color da entre 3,2:1 (naranja) y 4,1:1 (amarillo), así que ahí solo se usa a 24 px o más. En texto corriente, solo sobre `hoja`.

## Typography

Una familia, Archivo variable, en muchos anchos y pesos, como los avisos de un periódico. Los anchos extremos (62 % y 125 %) se reservan para avisos y palabras gigantes. Titulares y textos en minúscula normal. "Nothing You Could Do" es la letra de Elías y de nadie más.

## Layout

Doce columnas en la portada, con toda la letra chica en una misma cuadrícula de renglón (`--lh`). Las secciones alternan reparto: 7/4, 8/4, ancho completo, 5/7, 6/5. En el teléfono, cada explicación aparece justo debajo de lo que se tocó.

## Elevation & Depth

Solo flotan las hojas sueltas: contrato, respuesta y recorte. Sombra baja, difusa y desplazada hacia abajo.

## Shapes

Esquinas de 3 px en controles y rectas en el papel. Lo irregular es del bolígrafo: círculo, lazo, tachón, flecha y visto se generan a medida del texto en `js/app.js` (`trazos`).

## Imagery

Fotos impresas como en un periódico a color: trama de puntos a cuatro tintas (cian, magenta, amarillo y negro, cada una con su ángulo). La mano de la sección personal va a una sola tinta sobre el papel. Cada foto muestra el objeto del asunto, nunca un rostro que pueda pasar por Elías: es un personaje inventado. La de portada tiene fondo transparente para que el papel cambie de color debajo. Autores en `assets/img/CREDITOS.txt`.

## Components

- **Botón**: tinta sobre papel, se hunde a 0,97 al pulsar. El bolígrafo rodea los dos principales al pasar el puntero.
- **Opción** (día, hora, lugar, pestaña): contorno de 2 px; elegida, tinta llena; ocupada, tachada y atenuada.
- **Aviso**: titular clasificado que se rodea al elegirlo mientras los demás bajan de tono.
- **Cláusula**: texto con tachón y corrección a mano, unida a su explicación por una línea.

## Do's and Don'ts

- Usa el rojo para una corrección o una señal concreta.
- Rotula como ejemplo todo contrato y todo precio.
- No añadas otra familia, otro color de acento ni iconos ajenos a la tinta.
- No pongas etiquetas pequeñas encima de los titulares.
- Con movimiento reducido, muestra el resultado final: la cláusula ya tachada y corregida.
