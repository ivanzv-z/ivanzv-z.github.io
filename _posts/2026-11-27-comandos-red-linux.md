---
layout: post
title: "Comandos de red que uso todos los días en Linux"
date: 2026-11-27 19:00:00 +0100
categoria: Linux
description: "ip, ss, dig, curl y nc: con estos cinco resuelvo casi cualquier problema de red."
---

Cuando algo de red no funciona, estos cinco comandos me dicen casi siempre dónde está el problema.

## ip: mi dirección y mis rutas

```bash
ip -br a          # interfaces y direcciones, en una línea cada una
ip route          # por dónde sale el tráfico
```

## ss: qué está escuchando

```bash
sudo ss -tulpn
```

Lista los puertos abiertos y qué programa está detrás de cada uno. Ideal para saber si tu servidor web está escuchando de verdad, o quién ocupa el puerto 8080.

## dig: qué responde el DNS

```bash
dig tiendasya.es +short
dig @1.1.1.1 tiendasya.es +short
```

Si con tu DNS habitual no resuelve y con `1.1.1.1` sí, el problema es tu DNS, no la web.

## curl: hablar con un servidor

```bash
curl -I https://ejemplo.es           # solo las cabeceras
curl -v https://ejemplo.es -o /dev/null   # todo el saludo TLS
```

Muy útil para ver redirecciones, cabeceras de seguridad o errores de certificado.

## nc: ¿llego a ese puerto?

```bash
nc -zv 192.168.1.177 8006
```

Te dice si el puerto está abierto y llegas a él. Si falla, el problema es de red o de cortafuegos, no de la aplicación.

## El orden que sigo

1. ¿Tengo dirección y ruta? `ip`
2. ¿Resuelve el nombre? `dig`
3. ¿Llego al puerto? `nc`
4. ¿Responde bien la aplicación? `curl`
