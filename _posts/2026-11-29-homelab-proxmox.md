---
layout: post
title: "Mi homelab con Proxmox: para qué lo uso"
date: 2026-11-29 19:00:00 +0100
categoria: Homelab
description: "Un PC antiguo convertido en servidor donde preparo y pruebo webs antes de publicarlas."
---

Un homelab es un pequeño servidor en casa para aprender y probar sin riesgo. El mío es un PC de oficina de segunda mano con **Proxmox VE**, un sistema gratuito para crear máquinas virtuales y contenedores.

## Por qué Proxmox

- Es gratuito y se maneja desde el navegador.
- Permite **máquinas virtuales** (sistemas completos) y **contenedores LXC** (mucho más ligeros).
- Hace copias y *snapshots*: si rompo algo, vuelvo atrás en segundos.

## Para qué lo uso

**Preparar webs.** Cada proyecto vive en su propio contenedor. Lo monto, lo pruebo y, cuando está listo, lo paso al servidor definitivo.

**Practicar seguridad.** Monto máquinas vulnerables a propósito para practicar sin tocar nada ajeno.

**Probar actualizaciones.** Antes de actualizar algo importante, lo pruebo en una copia.

## Lo que aprendí montándolo

- **Apunta las IPs.** Con varios contenedores, acabas sin saber qué hay en cada dirección.
- **DNS y VPN no siempre se llevan bien.** Una VPN mal configurada puede dejar a tus contenedores sin resolver nombres y todo parece «lento» sin motivo.
- **Copias fuera del propio servidor.** Un snapshot en el mismo disco no te salva si el disco muere.

## Por dónde empezar

Cualquier PC con 8 GB de RAM y un SSD sirve para empezar. Descarga la ISO de la web de Proxmox, instálalo y entra a `https://IP-del-equipo:8006`.
