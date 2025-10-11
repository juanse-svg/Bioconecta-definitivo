# Bioconecta

Plataforma de gestión de proyectos biotecnológicos que permite la colaboración entre estudiantes, asesores y administradores para el desarrollo y seguimiento de proyectos de investigación.

## 📋 Tabla de Contenidos

- [Descripción del Proyecto](#descripción-del-proyecto)
- [Características Principales](#características-principales)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Instalación y Configuración](#instalación-y-configuración)
- [Configuración de Red - Router Cisco 1941s](#configuración-de-red---router-cisco-1941s)
- [Despliegue](#despliegue)
- [Documentación Adicional](#documentación-adicional)

## Descripción del Proyecto

Bioconecta es una plataforma web diseñada para facilitar la gestión de proyectos de investigación biotecnológica, permitiendo:

- Gestión de proyectos de investigación
- Asignación y seguimiento de tareas
- Colaboración entre estudiantes, asesores y administradores
- Generación de reportes y métricas
- Gestión de documentos y recursos
- Sistema de reservas y servicios

## Características Principales

- **Gestión de Proyectos**: Crear, editar y dar seguimiento a proyectos biotecnológicos
- **Sistema de Tareas**: Asignación y monitoreo de tareas con fechas límite
- **Reportes y Métricas**: Análisis de progreso, eficiencia y calidad de proyectos
- **Historial de Participación**: Seguimiento de actividades de usuarios
- **Reservas de Laboratorio**: Sistema de reserva de espacios y equipos
- **Roles y Permisos**: Sistema de autenticación con roles diferenciados (Estudiante, Asesor, Administrador)

## Estructura del Proyecto

```
Bioconecta-definitivo/
├── frontend/                 # Aplicación React con Tailwind CSS
│   ├── src/
│   │   ├── components/      # Componentes reutilizables
│   │   ├── pages/           # Páginas de la aplicación
│   │   └── styles.css       # Estilos globales
│   └── README.md
├── backend-biotecnologia/   # API NestJS
│   ├── src/
│   │   ├── auth/           # Módulo de autenticación
│   │   ├── proyectos/      # Gestión de proyectos
│   │   ├── tareas/         # Gestión de tareas
│   │   ├── reservas/       # Sistema de reservas
│   │   └── logs/           # Registro de actividades
│   ├── metricas/           # Sistema de métricas y reportes
│   └── README.md
└── README_DEPLOY.md        # Procedimientos de despliegue
```

## Instalación y Configuración

### Requisitos Previos

- Node.js 18+ 
- npm o pnpm
- Base de datos PostgreSQL o MySQL
- Git

### Frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend estará disponible en `http://localhost:5173` (o el puerto que indique Vite).

### Backend

```bash
cd backend-biotecnologia
npm install
npm run start:dev
```

El backend estará disponible en `http://localhost:3000`.

### Variables de Entorno

Crea un archivo `.env` en la carpeta `backend-biotecnologia` con las siguientes variables:

```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=tu_usuario
DATABASE_PASSWORD=tu_contraseña
DATABASE_NAME=bioconecta
JWT_SECRET=tu_secret_key_aqui
PORT=3000
```

## Configuración de Red - Router Cisco 1941s

Esta sección detalla la configuración del router Cisco 1941s utilizando PuTTY para la infraestructura de red del proyecto Bioconecta.

### 📡 Requisitos de Hardware

- Router Cisco 1941s
- Cable de consola (RJ45 a DB9 o USB)
- Computadora con PuTTY instalado
- Cable Ethernet para conexión de red

### 🔧 Instalación y Configuración de PuTTY

#### 1. Descargar PuTTY

Descarga PuTTY desde el sitio oficial: [https://www.putty.org/](https://www.putty.org/)

#### 2. Identificar el Puerto COM

1. Conecta el cable de consola del router a tu computadora
2. Abre el **Administrador de Dispositivos** de Windows:
   - Presiona `Win + X` y selecciona "Administrador de dispositivos"
   - O busca "Administrador de dispositivos" en el menú de inicio
3. Expande la sección **Puertos (COM y LPT)**
4. Identifica el puerto COM asignado (ej: COM3, COM4, etc.)

#### 3. Configurar PuTTY para Conexión Serial

1. Abre PuTTY
2. En la ventana de configuración, selecciona:
   - **Connection type**: `Serial`
   - **Serial line**: Ingresa el puerto COM identificado (ej: `COM3`)
   - **Speed**: `9600` (bits por segundo)

3. En el panel lateral izquierdo, ve a: **Connection → Serial**
4. Configura los siguientes parámetros:
   - **Speed (baud)**: `9600`
   - **Data bits**: `8`
   - **Stop bits**: `1`
   - **Parity**: `None`
   - **Flow control**: `None`

5. Opcionalmente, guarda la sesión:
   - Vuelve a la categoría **Session**
   - En "Saved Sessions" escribe un nombre: `Cisco-1941s`
   - Haz clic en **Save**

6. Haz clic en **Open** para establecer la conexión

#### 4. Verificar Conexión

Al presionar Enter en la consola de PuTTY, deberías ver:

```
Router>
```

Si no aparece nada, presiona Enter varias veces o reinicia el router.

### ⚙️ Configuración Básica del Router Cisco 1941s

#### 1. Entrar al Modo Privilegiado

```cisco
Router> enable
Router#
```

#### 2. Entrar al Modo de Configuración Global

```cisco
Router# configure terminal
Router(config)#
```

#### 3. Configurar Nombre del Router

```cisco
Router(config)# hostname Bioconecta-Router
Bioconecta-Router(config)#
```

#### 4. Configurar Contraseñas de Seguridad

**Contraseña de modo privilegiado (enable):**

```cisco
Bioconecta-Router(config)# enable secret tu_contraseña_segura
```

**Contraseña para consola:**

```cisco
Bioconecta-Router(config)# line console 0
Bioconecta-Router(config-line)# password tu_contraseña_consola
Bioconecta-Router(config-line)# login
Bioconecta-Router(config-line)# exit
```

**Contraseña para acceso remoto (Telnet/SSH):**

```cisco
Bioconecta-Router(config)# line vty 0 4
Bioconecta-Router(config-line)# password tu_contraseña_vty
Bioconecta-Router(config-line)# login
Bioconecta-Router(config-line)# transport input ssh
Bioconecta-Router(config-line)# exit
```

#### 5. Configurar Interfaces de Red

**Interface GigabitEthernet 0/0 (LAN interna):**

```cisco
Bioconecta-Router(config)# interface GigabitEthernet0/0
Bioconecta-Router(config-if)# description LAN Interna Bioconecta
Bioconecta-Router(config-if)# ip address 192.168.1.1 255.255.255.0
Bioconecta-Router(config-if)# no shutdown
Bioconecta-Router(config-if)# exit
```

**Interface GigabitEthernet 0/1 (WAN/Internet):**

```cisco
Bioconecta-Router(config)# interface GigabitEthernet0/1
Bioconecta-Router(config-if)# description WAN Internet
Bioconecta-Router(config-if)# ip address dhcp
Bioconecta-Router(config-if)# no shutdown
Bioconecta-Router(config-if)# exit
```

O si tienes IP estática:

```cisco
Bioconecta-Router(config)# interface GigabitEthernet0/1
Bioconecta-Router(config-if)# description WAN Internet
Bioconecta-Router(config-if)# ip address 200.X.X.X 255.255.255.0
Bioconecta-Router(config-if)# no shutdown
Bioconecta-Router(config-if)# exit
```

#### 6. Configurar Enrutamiento por Defecto

```cisco
Bioconecta-Router(config)# ip route 0.0.0.0 0.0.0.0 GigabitEthernet0/1
```

O si conoces la IP del gateway:

```cisco
Bioconecta-Router(config)# ip route 0.0.0.0 0.0.0.0 200.X.X.1
```

#### 7. Configurar Servidor DHCP (Opcional)

```cisco
Bioconecta-Router(config)# ip dhcp excluded-address 192.168.1.1 192.168.1.10
Bioconecta-Router(config)# ip dhcp pool BIOCONECTA-LAN
Bioconecta-Router(dhcp-config)# network 192.168.1.0 255.255.255.0
Bioconecta-Router(dhcp-config)# default-router 192.168.1.1
Bioconecta-Router(dhcp-config)# dns-server 8.8.8.8 8.8.4.4
Bioconecta-Router(dhcp-config)# exit
```

#### 8. Configurar SSH para Acceso Remoto Seguro

```cisco
Bioconecta-Router(config)# ip domain-name bioconecta.local
Bioconecta-Router(config)# crypto key generate rsa
```

Cuando se solicite el tamaño de la clave, ingresa: `2048`

```cisco
Bioconecta-Router(config)# ip ssh version 2
Bioconecta-Router(config)# username admin privilege 15 secret tu_contraseña_admin
```

#### 9. Configurar Banner de Acceso

```cisco
Bioconecta-Router(config)# banner motd #
******************************************
* Router Cisco 1941s - Bioconecta       *
* Acceso Autorizado Solamente           *
* Todos los accesos son registrados     *
******************************************
#
```

#### 10. Habilitar Logging

```cisco
Bioconecta-Router(config)# logging buffered 4096
Bioconecta-Router(config)# logging console
Bioconecta-Router(config)# service timestamps log datetime msec
```

#### 11. Guardar la Configuración

```cisco
Bioconecta-Router(config)# end
Bioconecta-Router# write memory
```

O:

```cisco
Bioconecta-Router# copy running-config startup-config
```

### 🔒 Configuración de Seguridad Avanzada

#### NAT (Network Address Translation)

Para permitir que los dispositivos de la red interna accedan a Internet:

```cisco
Bioconecta-Router(config)# interface GigabitEthernet0/0
Bioconecta-Router(config-if)# ip nat inside
Bioconecta-Router(config-if)# exit

Bioconecta-Router(config)# interface GigabitEthernet0/1
Bioconecta-Router(config-if)# ip nat outside
Bioconecta-Router(config-if)# exit

Bioconecta-Router(config)# access-list 1 permit 192.168.1.0 0.0.0.255
Bioconecta-Router(config)# ip nat inside source list 1 interface GigabitEthernet0/1 overload
```

#### Port Forwarding para Servicios Web

Para permitir acceso externo al servidor web de Bioconecta:

```cisco
# Frontend (puerto 80 → 5173)
Bioconecta-Router(config)# ip nat inside source static tcp 192.168.1.100 5173 interface GigabitEthernet0/1 80

# Backend (puerto 3000)
Bioconecta-Router(config)# ip nat inside source static tcp 192.168.1.100 3000 interface GigabitEthernet0/1 3000
```

Reemplaza `192.168.1.100` con la IP del servidor donde corre Bioconecta.

#### Access Control List (ACL) Básica

```cisco
Bioconecta-Router(config)# access-list 100 permit tcp any any eq 80
Bioconecta-Router(config)# access-list 100 permit tcp any any eq 443
Bioconecta-Router(config)# access-list 100 permit tcp any any eq 3000
Bioconecta-Router(config)# access-list 100 deny ip any any
```

### 🔍 Comandos de Verificación y Diagnóstico

#### Ver Configuración Actual

```cisco
Bioconecta-Router# show running-config
```

#### Ver Estado de Interfaces

```cisco
Bioconecta-Router# show ip interface brief
```

Salida esperada:
```
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     192.168.1.1     YES manual up                    up
GigabitEthernet0/1     200.X.X.X       YES DHCP   up                    up
```

#### Ver Tabla de Enrutamiento

```cisco
Bioconecta-Router# show ip route
```

#### Ver Traducciones NAT

```cisco
Bioconecta-Router# show ip nat translations
```

#### Probar Conectividad

```cisco
Bioconecta-Router# ping 8.8.8.8
Bioconecta-Router# ping 192.168.1.100
```

#### Ver Estadísticas de Interfaces

```cisco
Bioconecta-Router# show interfaces GigabitEthernet0/0
Bioconecta-Router# show interfaces GigabitEthernet0/1
```

#### Ver Clientes DHCP

```cisco
Bioconecta-Router# show ip dhcp binding
```

#### Ver Versión del IOS

```cisco
Bioconecta-Router# show version
```

### 🛠️ Solución de Problemas

#### Problema: No se conecta PuTTY al router

**Soluciones:**
1. Verifica que el cable de consola esté correctamente conectado
2. Confirma el puerto COM correcto en el Administrador de Dispositivos
3. Asegúrate de que la velocidad sea 9600 baud
4. Intenta con otro puerto USB de la computadora
5. Reinicia el router y vuelve a intentar

#### Problema: No hay acceso a Internet desde la LAN

**Soluciones:**
1. Verifica que NAT esté configurado correctamente:
   ```cisco
   Bioconecta-Router# show ip nat translations
   ```
2. Confirma que la ruta por defecto esté configurada:
   ```cisco
   Bioconecta-Router# show ip route
   ```
3. Verifica que la interface WAN tenga IP asignada:
   ```cisco
   Bioconecta-Router# show ip interface brief
   ```
4. Prueba conectividad desde el router:
   ```cisco
   Bioconecta-Router# ping 8.8.8.8
   ```

#### Problema: No se puede acceder remotamente por SSH

**Soluciones:**
1. Verifica que SSH esté habilitado:
   ```cisco
   Bioconecta-Router# show ip ssh
   ```
2. Confirma que las llaves RSA estén generadas:
   ```cisco
   Bioconecta-Router# show crypto key mypubkey rsa
   ```
3. Verifica la configuración de VTY:
   ```cisco
   Bioconecta-Router# show running-config | section line vty
   ```

#### Problema: Dispositivos no obtienen IP por DHCP

**Soluciones:**
1. Verifica la configuración del pool DHCP:
   ```cisco
   Bioconecta-Router# show ip dhcp pool
   ```
2. Revisa las direcciones excluidas:
   ```cisco
   Bioconecta-Router# show running-config | include dhcp
   ```
3. Verifica que la interface tenga configurado `ip helper-address` si es necesario

### 📊 Topología de Red Recomendada

```
                    Internet
                       |
                  [Modem ISP]
                       |
                       | (WAN)
              +--------+---------+
              | Cisco 1941s      |
              | GigabitEthernet  |
              | 0/1: 200.X.X.X   |
              +--------+---------+
                       | (LAN)
                       | GigabitEthernet 0/0
                       | 192.168.1.1
                       |
              +--------+---------+
              |    Switch        |
              +--+--+--+--+--+---+
                 |  |  |  |  |
              [PC1][PC2][PC3][Servidor Bioconecta]
                              192.168.1.100
```

### 📝 Configuración de Respaldo

Es importante hacer respaldo de la configuración regularmente:

#### Guardar configuración en TFTP Server

```cisco
Bioconecta-Router# copy running-config tftp:
Address or name of remote host []? 192.168.1.50
Destination filename [bioconecta-router-confg]? backup-bioconecta-router.txt
```

#### Restaurar configuración desde TFTP

```cisco
Bioconecta-Router# copy tftp: running-config
Address or name of remote host []? 192.168.1.50
Source filename []? backup-bioconecta-router.txt
```

### 🔐 Mejores Prácticas de Seguridad

1. **Cambia las contraseñas por defecto** inmediatamente
2. **Usa SSH en lugar de Telnet** para acceso remoto
3. **Configura ACLs** para controlar el tráfico
4. **Habilita logging** para auditoría
5. **Actualiza el IOS** regularmente a la última versión estable
6. **Desactiva servicios no utilizados**:
   ```cisco
   Bioconecta-Router(config)# no ip http server
   Bioconecta-Router(config)# no ip http secure-server
   Bioconecta-Router(config)# no cdp run
   ```
7. **Configura timeouts** para sesiones inactivas:
   ```cisco
   Bioconecta-Router(config)# line console 0
   Bioconecta-Router(config-line)# exec-timeout 5 0
   Bioconecta-Router(config-line)# line vty 0 4
   Bioconecta-Router(config-line)# exec-timeout 5 0
   ```
8. **Haz respaldos regulares** de la configuración
9. **Documenta todos los cambios** en la configuración
10. **Limita el acceso SSH** a direcciones IP específicas:
    ```cisco
    Bioconecta-Router(config)# access-list 10 permit 192.168.1.0 0.0.0.255
    Bioconecta-Router(config)# line vty 0 4
    Bioconecta-Router(config-line)# access-class 10 in
    ```

## Despliegue

Para procedimientos detallados de despliegue local, consulta [README_DEPLOY.md](./README_DEPLOY.md).

## Documentación Adicional

- [Frontend README](./frontend/README.md) - Documentación específica del frontend
- [Backend README](./backend-biotecnologia/README.md) - Documentación específica del backend
- [Módulo de Historial de Participación](./backend-biotecnologia/src/reservas/historial-participacion/README.md)
- [Procedimientos de Despliegue](./README_DEPLOY.md)

## Soporte y Contacto

Para soporte técnico o consultas sobre el proyecto Bioconecta, contacta al equipo de desarrollo.

## Licencia

Este proyecto es parte de un sistema de gestión académica de proyectos biotecnológicos.

---

**Última actualización**: 2025-10
