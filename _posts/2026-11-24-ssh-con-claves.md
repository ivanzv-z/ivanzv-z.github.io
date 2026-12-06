---
layout: post
title: "SSH con claves y sin contraseña"
date: 2026-11-24 19:00:00 +0100
categoria: Linux
description: "Entrar a tu servidor con una clave en vez de una contraseña es más cómodo y mucho más seguro."
---

Un servidor con SSH abierto recibe intentos de acceso automáticos desde el primer minuto. Con claves en lugar de contraseñas, esos intentos no tienen nada que adivinar.

## 1. Crea tu clave en tu ordenador

```bash
ssh-keygen -t ed25519 -C "ivan@portatil"
```

Ponle una frase de paso. Si alguien copia el archivo, sin la frase no le sirve.

Se crean dos archivos:

- `~/.ssh/id_ed25519`: la **privada**. No sale de tu ordenador nunca.
- `~/.ssh/id_ed25519.pub`: la **pública**. Esta es la que copias al servidor.

## 2. Cópiala al servidor

```bash
ssh-copy-id usuario@servidor
```

Pruébala: `ssh usuario@servidor` debería entrar sin pedir la contraseña del servidor.

## 3. Desactiva las contraseñas

**Con otra sesión abierta por si acaso**, edita `/etc/ssh/sshd_config`:

```
PasswordAuthentication no
PermitRootLogin prohibit-password
```

Y reinicia el servicio:

```bash
sudo systemctl restart ssh
```

Abre una terminal nueva y comprueba que sigues entrando antes de cerrar la vieja.

## 4. Un atajo para no escribir tanto

En `~/.ssh/config`:

```
Host proxmox
  HostName 192.168.1.177
  User root
```

Ahora basta con `ssh proxmox`. Y `scp archivo proxmox:/root/` también funciona.
