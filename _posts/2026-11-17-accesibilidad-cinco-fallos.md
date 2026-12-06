---
layout: post
title: "Accesibilidad web: cinco fallos que veo en casi todas las webs"
date: 2026-11-17 19:00:00 +0100
categoria: Web
description: "Contraste, textos alternativos, foco, etiquetas y tamaños de botón. Arreglarlos es rápido y ayuda a todo el mundo."
---

Una web accesible se puede usar con lector de pantalla, solo con teclado, con la vista cansada o con el móvil al sol. Estos cinco fallos aparecen en casi todas las webs que reviso.

## 1. Poco contraste

Texto gris clarito sobre blanco. Queda «elegante» y no se lee. La norma WCAG pide al menos **4,5 a 1** para texto normal. Cualquier comprobador de contraste te lo dice en segundos.

## 2. Imágenes sin texto alternativo

El atributo `alt` es lo que lee un lector de pantalla. Describe lo que importa de la imagen:

```html
<img src="plato.webp" alt="Arroz negro con alioli servido en paella">
```

Si la imagen es decorativa, `alt=""` para que se la salte.

## 3. Quitar el contorno de foco

`outline: none` hace que quien navega con el teclado no sepa dónde está. Si no te gusta el contorno, cámbialo, pero no lo quites:

```css
:focus-visible { outline: 2px solid #0f6e74; outline-offset: 3px; }
```

## 4. Formularios sin etiquetas

Un campo con solo *placeholder* pierde la pista al empezar a escribir y el lector de pantalla no sabe qué es. Usa siempre `<label>`.

## 5. Botones diminutos en el móvil

Un dedo necesita un objetivo de unos 44 px. Los iconos de 20 px pegados entre sí provocan pulsaciones erróneas.

## Cómo lo compruebo

- **axe DevTools** o Lighthouse en el navegador.
- Recorrer la página **solo con el tabulador**.
- Ampliar al 200 % y ver que nada se rompe.
