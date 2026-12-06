---
layout: post
title: "Cifrar el disco en Ubuntu: lo que hay que saber antes"
date: 2026-11-26 19:00:00 +0100
categoria: Linux
description: "LUKS protege tus datos si pierdes el portátil. Qué cubre, qué no y cómo prepararte."
---

Si te roban el portátil, la contraseña de tu usuario no protege nada: basta con sacar el disco y leerlo desde otro equipo. El cifrado de disco lo impide.

## Qué es LUKS

Es el sistema de cifrado de disco estándar en Linux. Al encender, pide una frase antes de arrancar. Sin ella, el disco es ruido.

## Qué protege y qué no

- **Protege** el equipo apagado: robo, pérdida, un disco que tiras o vendes.
- **No protege** el equipo encendido y con la sesión abierta. Ahí cuentan el bloqueo de pantalla y las actualizaciones.

## La forma sencilla: al instalar

El instalador de Ubuntu tiene la opción de cifrar el disco en *Funciones avanzadas*. Es lo más fácil y lo recomendable en un equipo nuevo.

## En un equipo que ya usas

Se puede cifrar sin reinstalar, pero es delicado: un corte de luz a medias puede dejar el disco inservible. Antes de nada:

1. **Copia de seguridad completa** y comprobada.
2. Portátil enchufado.
3. Un USB de Ubuntu a mano por si hay que rescatar algo.

Muchas veces sale más a cuenta reinstalar con cifrado y restaurar la copia.

## La frase de paso

- Larga: varias palabras al azar.
- Guárdala en tu gestor de contraseñas **y** en papel, en un sitio seguro.

Si la olvidas, no hay forma de recuperar los datos. Esa es precisamente la gracia del cifrado.
