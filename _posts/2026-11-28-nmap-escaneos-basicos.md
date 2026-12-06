---
layout: post
title: "Nmap: los escaneos que más uso"
date: 2026-11-28 19:00:00 +0100
categoria: Seguridad
description: "Descubrir equipos, ver puertos abiertos y saber qué servicio hay detrás. Solo en redes propias o con permiso."
---

Nmap es la herramienta clásica para ver qué hay en una red. Antes de nada: **escanea solo redes y equipos propios o con autorización por escrito**. Escanear sistemas ajenos puede ser delito.

## 1. ¿Qué equipos hay en mi red?

```bash
nmap -sn 192.168.1.0/24
```

No mira puertos, solo qué direcciones responden. Útil para encontrar ese servidor o esa impresora a la que no sabes qué IP le ha dado el router.

## 2. Puertos abiertos más comunes

```bash
nmap 192.168.1.177
```

Revisa los 1000 puertos más usados.

## 3. Todos los puertos

```bash
nmap -p- 192.168.1.177
```

Tarda más, pero encuentra servicios en puertos poco habituales.

## 4. Qué servicio y qué versión

```bash
nmap -sV -p 22,80,443,8006 192.168.1.177
```

Te dice, por ejemplo, qué versión de OpenSSH o de Nginx hay detrás. Con la versión puedes buscar si tiene vulnerabilidades conocidas.

## 5. Guardar el resultado

```bash
nmap -sV -oN informe.txt 192.168.1.0/24
```

## Para qué lo uso en casa

Una vez al mes escaneo mi propia red. Si aparece un puerto que no reconozco, investigo qué lo ha abierto.
