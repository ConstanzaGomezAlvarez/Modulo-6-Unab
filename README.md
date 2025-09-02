# Formulario de Registro con Vue 3 + Vite

Este proyecto implementa un formulario de registro usando **Vue 3**, **Vite**, **Bootstrap 5** e **internacionalización (vue-i18n)**.  
Además, incluye **tests unitarios** con **Vitest** y **Vue Test Utils**.

---

## 🚀 Características

- **Vue 3 + Vite**: Proyecto moderno y rápido para desarrollo front-end.
- **Componentes separados**:
  - `Form.vue`: contiene los campos del formulario y validaciones.
  - `Summary.vue`: muestra un resumen de los datos ingresados.
- **Validaciones**:
  - Nombre: al menos 2 caracteres.
  - Email: formato válido.
  - Edad: debe estar entre 18 y 120.
- **Internacionalización (i18n)**: soporta **español** e **inglés**.
- **Bootstrap 5**: para estilos rápidos y responsive.
- **Tests con Vitest**: validaciones básicas del formulario.

---

## 📂 Estructura del proyecto

```
vue-form-vite/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.js
│   ├── App.vue
│   ├── i18n.js
│   └── components/
│       ├── Form.vue
│       └── Summary.vue
└── tests/
    └── form.test.js
```

---

## ⚙️ Instalación y ejecución

1. Clonar este repositorio o descomprimir el ZIP.
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Ejecutar servidor de desarrollo:
   ```bash
   npm run dev
   ```
   Luego abrir en el navegador la URL indicada (por defecto: `http://localhost:5173`).

---

## 🧪 Ejecutar los tests

```bash
npm run test
```

---

## 🌍 Internacionalización

- Idioma por defecto: **Español (es)**.
- Idioma alternativo: **Inglés (en)**.
- Para cambiar el idioma, modificar la propiedad `locale` en `src/i18n.js`.

---

## ✨ Autoría

Proyecto preparado como ejemplo académico para el módulo **M6AE1 - ABPRO1**.
