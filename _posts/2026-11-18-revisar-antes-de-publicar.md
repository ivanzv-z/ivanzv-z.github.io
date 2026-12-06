---
layout: post
title: "Lo que reviso antes de publicar cualquier web"
date: 2026-11-18 19:00:00 +0100
categoria: Web
description: "Mi lista de comprobación final: seguridad, SEO básico, legal, rendimiento y que funcione en el móvil."
---

Publicar una web con un formulario roto o sin política de privacidad es fácil de evitar. Esta es la lista que repaso antes de cada lanzamiento.

## Funciona

- [ ] Todos los formularios envían y llega el correo.
- [ ] Hay página de **gracias** después de enviar.
- [ ] Los errores se explican: qué ha fallado y cómo arreglarlo.
- [ ] Página 404 propia, con enlace a la portada.

## Se ve bien

- [ ] Móvil, tablet y ordenador, sin scroll horizontal.
- [ ] El botón principal se ve sin bajar.
- [ ] El menú del móvil se abre, se cierra y no deja el fondo moviéndose.

## Se encuentra

- [ ] Título y descripción distintos en cada página.
- [ ] `robots.txt` y `sitemap.xml`.
- [ ] Imagen para compartir en redes (Open Graph).
- [ ] Favicon en todos los tamaños.

## Es segura

- [ ] HTTPS y redirección desde HTTP.
- [ ] Cabeceras de seguridad.
- [ ] Sin usuarios de prueba ni contraseñas por defecto.
- [ ] Errores de PHP ocultos al público.
- [ ] Copia de seguridad hecha **y probada**.

## Cumple

- [ ] Aviso legal con los datos del titular.
- [ ] Política de privacidad y de cookies.
- [ ] Las cookies que no son necesarias no se cargan hasta que el usuario acepta.

## Es rápida

- [ ] Imágenes en WebP o AVIF y a su tamaño.
- [ ] Nada que bloquee la carga sin necesidad.
- [ ] Lighthouse en verde, o casi.

Tardo una tarde en recorrerla. Me ha ahorrado bastantes llamadas de «no me llegan los mensajes del formulario».
