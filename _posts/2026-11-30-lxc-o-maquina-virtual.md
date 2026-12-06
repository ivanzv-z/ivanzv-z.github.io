---
layout: post
title: "Contenedores LXC o máquinas virtuales en Proxmox"
date: 2026-11-30 19:00:00 +0100
categoria: Homelab
description: "Cuándo usar cada uno: ligereza frente a aislamiento."
---

Proxmox ofrece dos formas de separar servicios: contenedores LXC y máquinas virtuales (VM). Parecen lo mismo, pero no lo son.

## Contenedor LXC

Comparte el núcleo (kernel) de Linux con el servidor.

- **Ligero**: arranca en segundos y gasta muy poca memoria.
- **Solo Linux**.
- **Aislamiento menor**: un fallo grave en el núcleo afectaría a todos.

## Máquina virtual

Emula un ordenador completo con su propio núcleo.

- **Más pesada**: necesita su memoria y su disco reservados.
- **Cualquier sistema**: Linux, Windows, BSD.
- **Aislamiento mayor**.

## Cuándo uso cada uno

| Para | Uso |
| --- | --- |
| Una web WordPress, una base de datos, un servicio Linux | LXC |
| Windows, o algo con su propio kernel | VM |
| Máquinas vulnerables para practicar seguridad | VM |
| Docker | VM, o LXC con cuidado |

## Un consejo con LXC

Crea los contenedores como **no privilegiados** (es la opción por defecto). Si alguien consigue ser root dentro, en el servidor real no lo es.

## Y con las dos

Haz un *snapshot* antes de cualquier cambio grande. Es gratis, tarda segundos y te ahorra muchas horas.
