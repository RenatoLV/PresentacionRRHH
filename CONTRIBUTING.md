# Guía de colaboración sin conflictos

Este repositorio está diseñado para que **Bastián**, **Natalia** y **Renato** trabajen al mismo tiempo en la presentación sin pisarse el código.

---

## 1. Regla de oro: cada persona edita su carpeta

| Persona | Rama recomendada | Carpeta de datos | Carpeta de capturas |
| :--- | :--- | :--- | :--- |
| **Bastián** (`@bastianfigueroabaez-hub`) | `bastian/<tema>` | `src/oficinas/bastian/` | `assets/nomina-screens/`, `assets/contract-screens/`, `assets/new-income-screens/` (o nueva carpeta `assets/<app>-screens/`) |
| **Natalia** (`@natiaab`) | `natalia/<tema>` | `src/oficinas/natalia/` | `assets/fiscalizacion-screens/`, `assets/hours-ordered-screens/` (o nueva carpeta `assets/<app>-screens/`) |
| **Renato** (`@RenatoLV`) | `renato/<tema>` | `src/oficinas/renato/` | `assets/<app>-screens/` |

- Para editar el texto de una diapositiva específica, cada diapositiva está separada en `src/slides/01-portada.html` a `07-despliegue-alternativo.html`.
- **Nunca subas `dist/`**: esa carpeta está en `.gitignore` y se genera automáticamente con `npm run build` (y en GitHub Actions).
- **No trabajes directo en `main`**: crea siempre una rama corta con tu nombre y abre un Pull Request.

---

## 2. Flujo de trabajo diario con Git

```bash
# 1. Actualizar tu copia local de main
git checkout main
git pull origin main

# 2. Crear tu rama de trabajo (usa tu nombre como prefijo)
git checkout -b natalia/completar-app-6
# o: git checkout -b bastian/actualizar-contratos
# o: git checkout -b renato/agregar-app-7

# 3. Editar tus archivos y previsualizar en el navegador
npm run dev

# 4. Validar que no haya rutas rotas ni errores antes de subir
npm run validate

# 5. Guardar cambios y subir tu rama
git add .
git commit -m "feat(natalia): completar ficha y capturas de APP 6"
git push -u origin natalia/completar-app-6
```

Luego entra a GitHub y haz clic en **Compare & pull request** hacia `main`. GitHub validará automáticamente tu PR y, una vez aprobado y fusionado, actualizará la presentación en línea.

---

## 3. Cómo completar una aplicación pendiente (`app-6.js`, `app-7.js`, `app-8.js`, `app-9.js`)

No necesitas tocar HTML, CSS ni JavaScript del motor. Solo edita tu archivo en `src/oficinas/<tu-nombre>/`:

1. Guarda tus capturas (anonimizadas) en una carpeta dentro de `assets/`, por ejemplo:
   `assets/mi-app-screens/inicio.png`
2. Abre tu archivo (ej. `src/oficinas/natalia/app-6.js` o `src/oficinas/renato/app-7.js`).
3. Reemplaza el contenido usando esta estructura:

```js
export const app6 = {
  id: 'nombre-unico-sin-espacios',
  name: 'Nombre en la tarjeta',
  cardSubtitle: 'Subtítulo breve · máximo 1 línea',
  sectionLabel: 'NOMBRE APP · SUBTÍTULO BARRA SUPERIOR',
  eyebrow: 'Oficina · categoría · alcance',
  title: 'Título principal de la ficha',
  lede: 'Descripción breve de qué hace la aplicación y cómo se integra.',
  flowAriaLabel: 'Flujo de Nombre App',
  steps: [
    {
      label: 'PASO 1',
      title: 'Título del paso 1',
      description: 'Explicación breve del primer paso.'
    },
    {
      label: 'PASO 2',
      title: 'Título del paso 2',
      description: 'Explicación breve del segundo paso.'
    },
    {
      label: 'PASO 3',
      title: 'Título del paso 3',
      description: 'Explicación breve del tercer paso.'
    },
    {
      label: 'PASO 4',
      title: 'Título del paso 4',
      description: 'Explicación breve del cuarto paso.'
    }
  ],
  // Opcional: nota destacada bajo el flujo ('neutral' o 'amber')
  statusNote: {
    variant: 'neutral',
    label: 'Nota:',
    text: 'Texto opcional sobre estado o reglas destacadas.'
  },
  gallery: {
    title: 'Vistas de Nombre App',
    note: 'Capturas de referencia · datos personales anonimizados',
    lightboxTitle: 'Vista ampliada · Nombre App',
    autoplay: false,          // true para avanzar cada 5 segundos
    preserveMaskRatio: false, // true si usas `masks` sobre capturas 2:1
    defaultIndex: 0,
    screens: [
      {
        label: 'Inicio',
        src: 'assets/mi-app-screens/inicio.png',
        alt: 'Descripción accesible de la imagen',
        caption: 'Inicio · breve explicación de esta vista.',
        // Opcional: recuadros de anonimización en porcentaje sobre la imagen
        masks: [
          // { left: '15%', top: '40%', width: '30%', height: '10%', text: 'Datos anonimizados' }
        ]
      }
    ]
  }
};
```

4. Si quieres agregar una **cuarta aplicación** en tu oficina:
   - Crea un nuevo archivo `src/oficinas/<tu-nombre>/mi-nueva-app.js`.
   - Impórtalo y agrégalo al arreglo `apps` en `src/oficinas/<tu-nombre>/index.js`.
5. Ejecuta `npm run validate` para comprobar que todas las imágenes existen y `npm run dev` para ver el resultado en `http://localhost:4173`.
