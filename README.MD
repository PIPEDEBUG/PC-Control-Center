# PC Control Center

PC Control Center es una aplicación de escritorio desarrollada con Electron y JavaScript que busca centralizar diferentes herramientas de administración y diagnóstico de un computador Windows.

Actualmente el proyecto permite consultar información del hardware y sistema operativo, visualizar unidades de almacenamiento y consultar los programas instalados en Windows.

> Proyecto en desarrollo

---

## Características

Actualmente PC Control Center incluye:

- Información del sistema
- Información del procesador
- Información de memoria RAM
- Información de GPU
- Información de almacenamiento
- Información del sistema operativo
- Listado de programas instalados
- Búsqueda de programas
- Actualización de información del sistema
- Interfaz gráfica oscura
- Arquitectura basada en Electron

### Próximamente

- Desinstalación de programas
- Limpieza de archivos temporales
- Información avanzada de discos
- Gestión de programas de inicio
- Información de red
- Configuración de la aplicación
- Información avanzada del hardware
- Herramientas de mantenimiento

---

## Capturas

### Inicio

![Dashboard](docs/screenshots/dashboard.png)

### Programas instalados

![Programas](docs/screenshots/programas.png)

---

## Tecnologías utilizadas

- JavaScript
- HTML5
- CSS3
- Electron
- Node.js
- systeminformation
- PowerShell
- Windows Registry

---

## Requisitos

### Para utilizar la versión compilada

- Windows 10 o Windows 11
- Arquitectura x64

No es necesario instalar Node.js ni Visual Studio Code para utilizar la versión compilada.

### Para ejecutar el proyecto desde el código fuente

- Windows 10/11
- Node.js
- npm
- Git
- Visual Studio Code (recomendado)

---

## Instalación

### Usuario final

Puedes descargar la última versión desde la sección:

**Releases**

Descarga el instalador `.exe` y sigue las instrucciones del instalador.

---

## Ejecutar desde código fuente

Clona el repositorio:

```bash
git clone https://github.com/PIPEDEBUG/PC-Control-Center.git
cd PC-Control-Center
```

Instala las dependencias:

```bash
npm install
```

Inicia la aplicación:

```bash
npm start
```

---

## Generar el instalador

```bash
npm run build
```

El instalador `.exe` se genera en la carpeta `dist/`.

---

## Actualizaciones automáticas

La aplicación instalada se actualiza sola usando
[electron-updater](https://www.electron.build/auto-update) y GitHub Releases:

1. Cada `push` (o PR fusionado) a `main` ejecuta el workflow
   [`.github/workflows/release.yml`](.github/workflows/release.yml).
2. El workflow compila el instalador y publica una release nueva
   con versión `MAJOR.MINOR.<número de ejecución>` (por ejemplo `1.0.7`).
3. Al abrirse (y cada 4 horas), la aplicación consulta GitHub Releases,
   descarga la versión nueva en segundo plano y ofrece reiniciar para
   instalarla. Si se pospone, se instala al cerrar la aplicación.

Notas:

- Para saltar de versión mayor o menor (`1.1.x`, `2.0.x`) cambia `version` en `package.json`.
- Las actualizaciones solo funcionan en la versión instalada, no con `npm start`.
- Las instalaciones de versiones anteriores a la primera con actualizaciones automáticas
  deben actualizarse manualmente una vez descargando el instalador desde Releases.

---

## Estructura del proyecto

```
src/
├── main.cjs                 # Proceso principal de Electron e IPC
├── preload.cjs              # API segura expuesta al renderer (window.pcAPI)
├── updater.cjs              # Actualizaciones automáticas (GitHub Releases)
├── services/
│   ├── system.service.cjs   # Información de hardware y sistema
│   └── programs.service.cjs # Programas instalados (Registro de Windows)
└── renderer/
    ├── index.html
    ├── app.js
    └── styles.css
```

---

## Licencia

MIT


