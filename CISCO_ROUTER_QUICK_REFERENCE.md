# Guía Rápida - Router Cisco 1941s con PuTTY

Esta es una guía de referencia rápida para la configuración del router Cisco 1941s. Para documentación completa, consulta el [README.md](./README.md).

## Configuración de PuTTY

### Parámetros de Conexión Serial
- **Puerto COM**: Ver en Administrador de Dispositivos (ej: COM3)
- **Velocidad**: 9600 baud
- **Bits de datos**: 8
- **Bits de parada**: 1
- **Paridad**: Ninguna
- **Control de flujo**: Ninguno

## Comandos Esenciales del Router

### Comandos Básicos
```cisco
Router> enable                          # Modo privilegiado
Router# configure terminal              # Modo configuración
Router(config)# hostname Bioconecta-Router
Router(config)# end                     # Salir de config
Router# write memory                    # Guardar configuración
```

### Configurar Contraseñas
```cisco
Router(config)# enable secret MiPassword123
Router(config)# line console 0
Router(config-line)# password ConsolePass
Router(config-line)# login
Router(config-line)# exit
Router(config)# line vty 0 4
Router(config-line)# password VtyPass
Router(config-line)# login
Router(config-line)# transport input ssh
Router(config-line)# exit
```

### Configurar Interfaces
```cisco
# Interface LAN (GigabitEthernet 0/0)
Router(config)# interface GigabitEthernet0/0
Router(config-if)# description LAN Interna
Router(config-if)# ip address 192.168.1.1 255.255.255.0
Router(config-if)# no shutdown
Router(config-if)# exit

# Interface WAN (GigabitEthernet 0/1)
Router(config)# interface GigabitEthernet0/1
Router(config-if)# description WAN Internet
Router(config-if)# ip address dhcp
Router(config-if)# no shutdown
Router(config-if)# exit
```

### Configurar NAT
```cisco
Router(config)# interface GigabitEthernet0/0
Router(config-if)# ip nat inside
Router(config-if)# exit
Router(config)# interface GigabitEthernet0/1
Router(config-if)# ip nat outside
Router(config-if)# exit
Router(config)# access-list 1 permit 192.168.1.0 0.0.0.255
Router(config)# ip nat inside source list 1 interface GigabitEthernet0/1 overload
```

### Configurar DHCP
```cisco
Router(config)# ip dhcp excluded-address 192.168.1.1 192.168.1.10
Router(config)# ip dhcp pool BIOCONECTA-LAN
Router(dhcp-config)# network 192.168.1.0 255.255.255.0
Router(dhcp-config)# default-router 192.168.1.1
Router(dhcp-config)# dns-server 8.8.8.8 8.8.4.4
Router(dhcp-config)# exit
```

### Configurar SSH
```cisco
Router(config)# ip domain-name bioconecta.local
Router(config)# crypto key generate rsa
# Selecciona: 2048
Router(config)# ip ssh version 2
Router(config)# username admin privilege 15 secret AdminPass123
```

### Configurar Ruta por Defecto
```cisco
Router(config)# ip route 0.0.0.0 0.0.0.0 GigabitEthernet0/1
```

## Comandos de Verificación

```cisco
show running-config              # Ver configuración actual
show ip interface brief          # Estado de interfaces
show ip route                    # Tabla de enrutamiento
show ip nat translations         # Traducciones NAT
show ip dhcp binding             # Clientes DHCP
show version                     # Versión del IOS
ping 8.8.8.8                     # Probar conectividad
```

## Port Forwarding para Bioconecta

```cisco
# Frontend (puerto 80 → 5173)
Router(config)# ip nat inside source static tcp 192.168.1.100 5173 interface GigabitEthernet0/1 80

# Backend (puerto 3000)
Router(config)# ip nat inside source static tcp 192.168.1.100 3000 interface GigabitEthernet0/1 3000
```

## Comandos de Seguridad

```cisco
# Deshabilitar servicios no usados
Router(config)# no ip http server
Router(config)# no ip http secure-server
Router(config)# no cdp run

# Configurar timeouts
Router(config)# line console 0
Router(config-line)# exec-timeout 5 0
Router(config-line)# line vty 0 4
Router(config-line)# exec-timeout 5 0

# Limitar acceso SSH por IP
Router(config)# access-list 10 permit 192.168.1.0 0.0.0.255
Router(config)# line vty 0 4
Router(config-line)# access-class 10 in
```

## Respaldo y Restauración

```cisco
# Guardar configuración
Router# copy running-config startup-config
# o
Router# write memory

# Respaldo a TFTP
Router# copy running-config tftp:
# Ingresa IP del servidor TFTP y nombre de archivo

# Restaurar desde TFTP
Router# copy tftp: running-config
```

## Solución Rápida de Problemas

| Problema | Comando de Diagnóstico |
|----------|------------------------|
| No hay conexión PuTTY | Verificar puerto COM en Administrador de Dispositivos |
| Interface caída | `show ip interface brief` → `no shutdown` |
| Sin Internet | `show ip route` y `ping 8.8.8.8` |
| NAT no funciona | `show ip nat translations` |
| DHCP no asigna IPs | `show ip dhcp binding` |

## Topología de Red Bioconecta

```
Internet → Modem ISP → [WAN] Cisco 1941s [LAN] → Switch → Dispositivos
                       GigE 0/1    GigE 0/0
                       (DHCP)      192.168.1.1
```

## Contacto

Para más información, consulta la [documentación completa en README.md](./README.md)

---
**Versión**: 1.0 | **Última actualización**: 2025-10
