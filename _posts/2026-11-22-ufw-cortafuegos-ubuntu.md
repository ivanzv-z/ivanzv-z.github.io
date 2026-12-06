---
layout: post
title: "UFW: un cortafuegos en Ubuntu con cinco comandos"
date: 2026-11-22 19:00:00 +0100
categoria: Linux
description: "Cerrar todo lo que entra salvo lo que necesitas, sin pelearte con iptables."
---

UFW (*Uncomplicated Firewall*) viene en Ubuntu y es una forma sencilla de manejar el cortafuegos del sistema.

## Los cinco comandos

```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH
sudo ufw enable
sudo ufw status verbose
```

1. Bloquea por defecto todo lo que **entra**.
2. Permite todo lo que **sale** (navegar, actualizar).
3. Deja pasar SSH. **Hazlo antes de activar** si estás conectado a un servidor remoto, o te quedarás fuera.
4. Lo enciende.
5. Muestra las reglas.

## Abrir lo que necesites

Un servidor web:

```bash
sudo ufw allow 80,443/tcp
```

Un puerto solo para tu red de casa:

```bash
sudo ufw allow from 192.168.1.0/24 to any port 8006 proto tcp
```

## Borrar una regla

```bash
sudo ufw status numbered
sudo ufw delete 3
```

## Limitar intentos de SSH

```bash
sudo ufw limit OpenSSH
```

Bloquea temporalmente una dirección que intenta conectar demasiadas veces seguidas.

## Ojo con Docker

Docker crea sus propias reglas de iptables y puede dejar puertos abiertos aunque UFW diga lo contrario. Si publicas contenedores, publica los puertos solo en `127.0.0.1` y usa un proxy delante.
