---
layout: post
title: "Fail2ban: banear a quien insiste"
date: 2026-11-25 19:00:00 +0100
categoria: Linux
description: "Lee los registros del servidor y bloquea las direcciones que fallan demasiadas veces."
---

Fail2ban vigila los registros de tu servidor. Cuando una dirección falla varias veces seguidas (al entrar por SSH, en un login web...), la bloquea en el cortafuegos durante un tiempo.

## Instalación

```bash
sudo apt install fail2ban
```

## Configuración básica

No edites `jail.conf`: se sobrescribe al actualizar. Crea `/etc/fail2ban/jail.local`:

```ini
[DEFAULT]
bantime  = 1h
findtime = 10m
maxretry = 5
ignoreip = 127.0.0.1/8 192.168.1.0/24

[sshd]
enabled = true
```

- 5 fallos en 10 minutos: bloqueado 1 hora.
- `ignoreip`: tu red de casa nunca se bloquea, para no echarte a ti mismo.

```bash
sudo systemctl restart fail2ban
```

## Ver qué está pasando

```bash
sudo fail2ban-client status sshd
```

Muestra cuántos fallos ha visto y qué direcciones tiene bloqueadas.

## Desbloquear una dirección

```bash
sudo fail2ban-client set sshd unbanip 203.0.113.7
```

## También para webs

Fail2ban trae filtros para Nginx y Apache, y se pueden escribir filtros propios. Por ejemplo, uno que lea los intentos fallidos en `wp-login.php` del registro de acceso y bloquee a los bots antes de que lleguen a WordPress.
