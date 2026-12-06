---
layout: post
title: "Copias de seguridad 3-2-1: la regla que te salva de un ransomware"
date: 2026-11-06 19:00:00 +0100
categoria: Seguridad
description: "Tres copias, en dos soportes distintos y una fuera de casa. Así no pierdes nada aunque falle todo lo demás."
---

Un disco que se rompe, un portátil que te roban o un ransomware que cifra tus archivos. Las tres cosas tienen la misma solución: una copia que no esté en el mismo sitio.

## La regla 3-2-1

- **3 copias** de lo importante: el original y dos más.
- **2 soportes distintos**: por ejemplo, el disco del portátil y un disco externo.
- **1 copia fuera**: en la nube o en otra casa.

## Por qué no basta con un disco externo enchufado

Si el disco está conectado siempre, un ransomware lo cifra igual que el resto. Por eso:

- Desconecta el disco externo cuando termine la copia.
- O usa una nube con **historial de versiones**, para volver al archivo de antes del ataque.

## Cómo lo hago yo en Linux

Para copias a un disco externo uso `rsync`:

```bash
rsync -a --delete ~/Documentos/ /media/ivan/copia/Documentos/
```

- `-a` conserva permisos y fechas.
- `--delete` borra en la copia lo que borraste en el original. Quítalo si prefieres no perder nunca nada.

Para copias con versiones y cifradas, **Déjà Dup** (viene en Ubuntu) o **restic** son buenas opciones.

## Lo que casi nadie hace: probar la copia

Una copia que nunca has restaurado es una esperanza, no una copia. Una vez al mes, recupera un archivo cualquiera y ábrelo. Si funciona, puedes dormir tranquilo.
