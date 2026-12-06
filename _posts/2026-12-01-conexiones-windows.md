---
layout: post
title: "Ver qué programas se conectan a internet en Windows"
date: 2026-12-01 19:00:00 +0100
categoria: Windows
description: "Con las herramientas que trae Windows puedes saber quién habla con quién, sin instalar nada."
---

¿Ese programa que no usas está enviando datos? Windows trae herramientas para comprobarlo.

## Monitor de recursos

1. Pulsa Inicio, escribe **resmon** y ábrelo.
2. Pestaña **Red**.
3. En **Conexiones TCP** verás cada programa, la dirección remota y el puerto.

Es lo más visual sin instalar nada.

## Desde la terminal

Abre PowerShell **como administrador**:

```powershell
netstat -b -n
```

- `-b` muestra el programa.
- `-n` muestra direcciones en número, que va más rápido.

Con PowerShell, más ordenado:

```powershell
Get-NetTCPConnection -State Established |
  Select-Object RemoteAddress, RemotePort,
    @{n='Programa'; e={(Get-Process -Id $_.OwningProcess).Name}} |
  Sort-Object Programa
```

## Qué mirar

- Programas que **no reconoces**.
- Programas en carpetas raras, como `AppData\Local\Temp`.
- Conexiones que se repiten a intervalos exactos, como un reloj.

## Si no quieres leer direcciones IP

Por eso hice **ZGuard**: muestra lo mismo pero traducido a «este programa habla con esta empresa, en este país», avisa de lo raro y permite bloquearlo con un clic. Lo tienes gratis en la portada.
