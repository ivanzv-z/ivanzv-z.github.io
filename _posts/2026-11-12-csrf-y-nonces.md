---
layout: post
title: "CSRF y los nonces de WordPress"
date: 2026-11-12 19:00:00 +0100
categoria: Seguridad
description: "Por qué un botón de otra web puede borrar algo en la tuya y cómo lo frenan los nonces."
---

El CSRF (*cross-site request forgery*) aprovecha que tu navegador envía tus cookies a cada web en la que tienes sesión iniciada, venga de donde venga la petición.

## El ataque

Estás conectado al panel de tu web. Abres otra página que contiene esto:

```html
<img src="https://tuweb.es/panel/?accion=borrar&id=12">
```

Tu navegador pide esa «imagen», envía tu sesión y el panel borra el elemento 12. Tú no has pulsado nada.

## La defensa: un código que solo conoce tu web

Cada formulario o enlace que cambia algo lleva un código secreto que la web genera para ti. La otra página no puede conocerlo, así que su petición falla.

En WordPress ese código se llama **nonce**.

Al crear el formulario:

```php
<form method="post">
  <?php wp_nonce_field( 'borrar_cliente_' . $id ); ?>
  <button>Borrar</button>
</form>
```

Al recibirlo:

```php
check_admin_referer( 'borrar_cliente_' . $id );
if ( ! current_user_can( 'manage_options' ) ) {
  wp_die( 'Sin permiso' );
}
```

## Tres reglas

1. **Nada que cambie datos por GET.** Borrar, guardar o pagar va siempre por POST.
2. **Nonce en cada acción**, ligado a lo que se hace y, mejor aún, al elemento concreto.
3. **El nonce no sustituye a los permisos.** Comprueba también que ese usuario puede hacer eso.

Las cookies con `SameSite=Lax` ayudan mucho, pero no sustituyen al nonce.
