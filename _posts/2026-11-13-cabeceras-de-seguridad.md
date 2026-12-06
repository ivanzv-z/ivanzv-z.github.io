---
layout: post
title: "Cabeceras de seguridad HTTP que toda web debería tener"
date: 2026-11-13 19:00:00 +0100
categoria: Web
description: "Seis cabeceras que se configuran una vez en el servidor y cierran ataques muy comunes."
---

Las cabeceras HTTP son instrucciones que el servidor envía al navegador junto a cada página. Algunas sirven para que el navegador te proteja.

## Las seis que pongo siempre

**Strict-Transport-Security**
Obliga a usar HTTPS durante el tiempo indicado, aunque alguien escriba `http://`.
```
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

**Content-Security-Policy**
Dice de dónde se pueden cargar scripts, estilos e imágenes. Es la defensa más fuerte contra el XSS. Empieza estricta y abre solo lo que necesites:
```
Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'
```

**X-Content-Type-Options**
Impide que el navegador adivine el tipo de un archivo y ejecute como script algo que no lo es.
```
X-Content-Type-Options: nosniff
```

**Referrer-Policy**
Controla cuánta información de la dirección se envía a otras webs al pulsar un enlace.
```
Referrer-Policy: strict-origin-when-cross-origin
```

**Permissions-Policy**
Desactiva lo que tu web no usa: cámara, micrófono, ubicación.
```
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

**frame-ancestors** (dentro de la CSP)
Evita que otra web meta la tuya dentro de un marco para engañar con clics.
```
Content-Security-Policy: frame-ancestors 'self'
```

## Cómo ponerlas en Nginx

```nginx
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
```

## Cómo comprobarlas

Abre las herramientas del navegador (F12), pestaña **Red**, recarga y pulsa la primera petición. O usa `curl -I https://tuweb.es`.
