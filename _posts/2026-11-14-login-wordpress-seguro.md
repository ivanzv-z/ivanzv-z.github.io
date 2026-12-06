---
layout: post
title: "Proteger el inicio de sesión de WordPress sin instalar diez plugins"
date: 2026-11-14 19:00:00 +0100
categoria: Web
description: "Límite de intentos, verificación en dos pasos y cerrar lo que no usas. Lo básico para que el login no sea una puerta abierta."
---

`/wp-login.php` recibe intentos de acceso automáticos desde el primer día que una web WordPress está en internet. Casi todos son bots probando contraseñas comunes.

## 1. Contraseñas largas y ningún usuario llamado «admin»

El usuario `admin` es lo primero que prueban. Crea un administrador con otro nombre y borra ese.

## 2. Limitar intentos

Tras varios fallos seguidos, bloquea esa dirección un rato. Puedes hacerlo con un plugin pequeño o, mejor aún, desde el servidor con **Fail2ban**, que corta al atacante antes de que llegue a WordPress.

## 3. Verificación en dos pasos para quien administra

Para cuentas de administrador, siempre. Si el plugin admite *passkeys*, mejor que los códigos.

## 4. Cerrar XML-RPC si no lo usas

`xmlrpc.php` permite probar muchas contraseñas en una sola petición. Si no usas la app móvil de WordPress ni Jetpack, ciérralo:

```php
add_filter( 'xmlrpc_enabled', '__return_false' );
```

## 5. Que no se pueda adivinar quién es usuario

Por defecto, `/?author=1` y la API REST revelan los nombres de usuario. Es fácil cerrarlo desde el tema o un plugin propio.

## 6. Mensajes de error que no ayuden al atacante

«La contraseña de ana@... es incorrecta» confirma que ese correo existe. Mejor un mensaje genérico: «Correo o contraseña incorrectos».

## 7. Bloquear el editor de archivos

En `wp-config.php`:

```php
define( 'DISALLOW_FILE_EDIT', true );
```

Si alguien entra al panel, no podrá modificar el código del tema desde ahí.
