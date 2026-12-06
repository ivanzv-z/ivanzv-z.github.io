---
layout: post
title: "HTTPS: qué protege y qué no"
date: 2026-11-21 19:00:00 +0100
categoria: Web
description: "El candado garantiza que nadie lee lo que envías por el camino. No garantiza que la web sea de fiar."
---

El candado del navegador se ha convertido en sinónimo de «web segura». Es un malentendido peligroso.

## Lo que sí hace HTTPS

- **Cifra** la conexión: quien esté en tu misma wifi no puede leer lo que envías ni recibes.
- **Comprueba** que el servidor es el dueño del dominio que aparece en la barra.
- **Impide** que alguien modifique la página por el camino.

## Lo que no hace

- **No dice nada de quién está detrás.** Una web de phishing en `banco-acceso-seguro.com` puede tener su candado igual que la real. Los certificados son gratuitos y se emiten en minutos.
- **No protege los datos una vez llegan.** Si el servidor está mal configurado, tus datos se pueden filtrar igual.
- **No limpia la web de malware.**

## La pregunta correcta

No es «¿tiene candado?», sino «¿es este el dominio que esperaba?». Fíjate en la dirección completa, no en el icono.

## Para quien hace webs

- Certificado gratuito con **Let's Encrypt** y renovación automática.
- Redirige todo el tráfico de HTTP a HTTPS.
- Activa **HSTS** para que el navegador no vuelva a intentar HTTP.
- Revisa que no quede ningún recurso cargado por `http://` dentro de la página: el navegador lo bloqueará o mostrará un aviso.
