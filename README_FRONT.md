# Frontend con Vite:

## Autenticación JWT

- Login mediante Django REST Framework (/api/token/)
- Tokens access y refresh
- Guardado en sessionStorage
- Verificación pasiva de expiración cada minuto
- Modal automático de “Sesión expirada” al vencer el token


## Estructura:

```bash
├── frontend_react/                  
│   ├── dist/                         # carpeta generada al compilar (npm run build)
│   ├── node_modules/
│   ├── public/                       # assets estáticos (imágenes, íconos, etc.)
│   ├── src/
│   │   ├── api/
│   │   │   ├── ConexionCrudApi.js
│   │   │   └── TokenApi.js
│   │   │   └── ...
│   │   │
│   │   ├── components/
│   │   │   ├── GenericForm.jsx
│   │   │   ├── GenericTable.jsx
│   │   │   ├── LoginForm.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── SessionExpiredModal.jsx
│   │   │   └── ...
│   │   │
│   │   ├── hooks/
│   │   │   ├── useCrud.js
│   │   │   └── useLogin.js
│   │   │   └── ...
│   │   │
│   │   ├── pages/
│   │   │   ├── EmpleadosPage.jsx
│   │   │   ├── Presentacion.jsx
│   │   │   └── ...
│   │   │
│   │   ├── styles/
│   │   │   ├── App.css
│   │   |   ├── index.css
│   │   │   └── ...
│   │   │
│   │   ├── App.jsx
│   │   └──  main.jsx
│   │
│   ├── .gitignore   
│   ├── eslint.config.js         
│   ├── index.html                   # este archivo lo genera Vite (no está en public)
│   ├── package-lock.json
│   ├── package.json
│   ├── README.md
│   └── vite.config.js
```