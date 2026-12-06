---
layout: post
title: "Reglas del Firewall de Windows desde PowerShell"
date: 2026-12-02 19:00:00 +0100
categoria: Windows
description: "Bloquear un programa, ver qué reglas hay y borrarlas sin entrar en menús."
---

El Firewall de Windows se puede manejar desde la interfaz, pero con PowerShell es más rápido y se puede repetir. Abre PowerShell **como administrador**.

## Bloquear que un programa salga a internet

```powershell
New-NetFirewallRule -DisplayName "Bloquear app" `
  -Direction Outbound -Action Block `
  -Program "C:\Ruta\al\programa.exe"
```

## Ver las reglas que has creado

```powershell
Get-NetFirewallRule -DisplayName "Bloquear*" |
  Select-Object DisplayName, Enabled, Direction, Action
```

## Desactivar sin borrar

```powershell
Disable-NetFirewallRule -DisplayName "Bloquear app"
```

## Borrar

```powershell
Remove-NetFirewallRule -DisplayName "Bloquear app"
```

## Bloquear una dirección concreta

```powershell
New-NetFirewallRule -DisplayName "Bloquear IP" `
  -Direction Outbound -Action Block -RemoteAddress 203.0.113.7
```

## Un consejo

Pon a tus reglas un **prefijo común** en el nombre, como `Mio -`. Así las encuentras y las borras todas de una vez sin tocar las del sistema:

```powershell
Get-NetFirewallRule -DisplayName "Mio -*" | Remove-NetFirewallRule
```
