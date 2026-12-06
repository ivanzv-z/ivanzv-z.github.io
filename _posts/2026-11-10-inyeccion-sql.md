---
layout: post
title: "Inyección SQL: cómo funciona y cómo se evita"
date: 2026-11-10 19:00:00 +0100
categoria: Seguridad
description: "Un ejemplo de consulta vulnerable, por qué falla y la forma correcta de escribirla en PHP."
---

La inyección SQL ocurre cuando lo que escribe el usuario se mete tal cual dentro de una consulta a la base de datos. El usuario deja de escribir **datos** y pasa a escribir **órdenes**.

## Un ejemplo vulnerable

```php
$email = $_POST['email'];
$sql = "SELECT * FROM usuarios WHERE email = '$email'";
```

Si alguien escribe esto en el campo del correo:

```
' OR '1'='1
```

La consulta queda así:

```sql
SELECT * FROM usuarios WHERE email = '' OR '1'='1'
```

Y `'1'='1'` siempre es verdad: devuelve **todos** los usuarios.

## La solución: consultas preparadas

Separas la consulta de los datos. La base de datos recibe primero la estructura y después los valores, y nunca los confunde.

Con PDO:

```php
$st = $pdo->prepare('SELECT * FROM usuarios WHERE email = ?');
$st->execute([$email]);
```

En WordPress, con `$wpdb->prepare()`:

```php
$fila = $wpdb->get_row(
  $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}clientes WHERE email = %s", $email )
);
```

## Lo que no sirve

- **Quitar comillas a mano**: siempre hay otra forma de escaparse.
- **Validar solo en el navegador**: se salta enviando la petición directamente, por ejemplo con un proxy como ZIntercept.

## Una capa más

Que el usuario de la base de datos de tu web tenga **solo los permisos que necesita**. Si algo falla, el daño queda limitado.
