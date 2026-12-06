---
layout: post
title: "WebP y AVIF: cuánto pesan de verdad las imágenes de tu web"
date: 2026-11-15 19:00:00 +0100
categoria: Web
description: "Las fotos suelen ser lo que más pesa en una web. Cambiar el formato y el tamaño puede dejarla en una fracción."
---

En la mayoría de webs de negocios, las fotos son lo que más pesa con diferencia. Y el peso se nota: en móvil con mala cobertura, una portada de 8 MB tarda segundos en aparecer.

## Tres cambios, por orden de impacto

**1. El tamaño adecuado**
Una foto de 4000 px de ancho mostrada en un hueco de 800 px descarga cinco veces más píxeles de los necesarios. Exporta a la medida real y usa `srcset` para pantallas grandes:

```html
<img src="sala-800.webp"
     srcset="sala-800.webp 800w, sala-1600.webp 1600w"
     sizes="(max-width: 800px) 100vw, 800px"
     width="800" height="533" alt="Comedor del restaurante">
```

**2. Un formato moderno**
WebP y AVIF ocupan bastante menos que JPEG con la misma calidad visible. Todos los navegadores actuales los soportan.

**3. Carga diferida**
`loading="lazy"` hace que las imágenes de más abajo no se descarguen hasta que el usuario se acerca. **Nunca** la pongas en la imagen principal de arriba del todo: la retrasa.

## Convertir desde la terminal

```bash
cwebp -q 80 foto.jpg -o foto.webp
```

Para muchas a la vez, con ImageMagick:

```bash
mogrify -format webp -quality 80 -resize 1600x\> *.jpg
```

## No olvides width y height

Indicar el ancho y el alto evita que el texto salte cuando la imagen termina de cargar. Ese salto se mide (CLS) y Google lo tiene en cuenta.
