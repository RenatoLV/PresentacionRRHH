# Presentación · Gestión de Personas (Municipalidad de Coquimbo)

Presentación web interactiva sobre la **arquitectura y evolución de la plataforma de Gestión de Personas**, organizada de forma modular para que **3 personas trabajen en paralelo desde GitHub sin pisarse ni generar conflictos**.

## Equipo y división de módulos

| Integrante | Usuario GitHub | Oficina / Alcance | Carpeta propia (zona sin conflictos) |
| :--- | :--- | :--- | :--- |
| **Bastián** | [@bastianfigueroabaez-hub](https://github.com/bastianfigueroabaez-hub) | Oficina de Movimiento de Personal (`Nómina Maestro`, `Contratos`, `Nuevos Ingresos`) | `src/oficinas/bastian/` y `assets/{nomina,contract,new-income}-screens/` |
| **Natalia** | [@natiaab](https://github.com/natiaab) | Oficina de Fiscalización (`Fiscalización RR.HH.`, `Horas Ordenadas`, `APP 6`) | `src/oficinas/natalia/` y `assets/{fiscalizacion,hours-ordered}-screens/` |
| **Renato** | [@RenatoLV](https://github.com/RenatoLV) | Dirección (`APP 7`, `APP 8`, `APP 9`) y estructura transversal | `src/oficinas/renato/`, `src/slides/`, `src/styles/` |

> Revisa la guía detallada paso a paso en [CONTRIBUTING.md](./CONTRIBUTING.md).

## Requisitos e inicio rápido

Solo necesitas **Node.js 18+** (no requiere `npm install` ni dependencias externas):

```bash
# 1. Clonar el repositorio
git clone https://github.com/RenatoLV/PresentacionRRHH.git
cd PresentacionRRHH

# 2. Abrir vista previa local (http://localhost:4173)
npm run dev

# 3. Validar que todas las diapositivas, módulos e imágenes estén correctos
npm run validate

# 4. Generar versión autocontenida para abrir sin servidor o imprimir a PDF (dist/)
npm run build
```

## Estructura del proyecto

```text
PresentacionRRHH/
├── index.html                      # Entrada web (GitHub Pages y servidor local)
├── package.json                    # Comandos: dev, validate, build (0 dependencias)
├── CONTRIBUTING.md                 # Flujo de ramas y guía para agregar/editar apps
├── .github/
│   ├── CODEOWNERS                  # Revisores automáticos por carpeta
│   ├── PULL_REQUEST_TEMPLATE.md    # Checklist de Pull Requests
│   └── workflows/deploy-pages.yml  # Validación automática y publicación en GitHub Pages
├── scripts/
│   ├── dev.mjs                     # Servidor local de desarrollo
│   ├── validate.mjs                # Verifica rutas de imágenes, IDs únicos y módulos
│   └── build.mjs                   # Compila dist/presentacion-gestion-personas.html (offline)
├── assets/                         # Logos y capturas agrupadas por aplicación
├── outputs/                        # Diagramas y borradores de apoyo
└── src/
    ├── config/deck-config.js       # Metadatos globales y orden de diapositivas
    ├── slides/                     # 1 archivo HTML independiente por diapositiva (01 a 07)
    ├── oficinas/
    │   ├── index.js                # Registro de las 3 oficinas
    │   ├── bastian/                # Apps de Movimiento de Personal
    │   ├── natalia/                # Apps de Fiscalización
    │   └── renato/                 # Apps de Dirección
    ├── styles/
    │   ├── main.css                # Importa todos los estilos en orden
    │   ├── tokens.css              # Colores y variables municipales
    │   ├── base.css                # Lienzo, barra superior, controles e impresión
    │   ├── slides/                 # Estilos independientes por diapositiva
    │   └── components/             # Estilos de ficha de detalle, galería y lightbox
    └── js/
        ├── main.js                 # Carga diapositivas e inicializa la presentación
        ├── deck.js                 # Navegación (botones, teclado, touch, PDF)
        ├── ecosystem.js            # Renderizado de oficinas y detalle de aplicaciones
        └── gallery.js              # Galería unificada, autoplay, lightbox y máscaras
```

## Publicación automática (GitHub Pages)

Cada vez que se fusiona un Pull Request en `main`, GitHub Actions ejecuta automáticamente:

1. `npm run validate` para confirmar que no falte ninguna imagen ni exista un error de sintaxis.
2. `npm run build` para generar el paquete descargable offline (`presentacion-offline-html`).
3. Despliegue automático a GitHub Pages (`https://renatolv.github.io/PresentacionRRHH/`).
