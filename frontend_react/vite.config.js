import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    open: true, // abre navegador automáticamente
    proxy: {'/api': 'http://127.0.0.1:8000'} /* origen backend: rutas con /api dirigidas a la url indicada*/
  }
})

/* Vite intercepta la petición solo durante desarrollo y la envía al backend, como si viniera del mismo servidor.
Evitando el bloqueo por CORS 

se habia usado CRA(Create React App): herramienta oficial de React que permite crear proyectos de React listos para usar,
sin configurar Webpack, Babel, o cosas complicadas manualmente.

Básicamente, es un generador de proyectos React “listos para correr”.

CRA es más “todo incluido y listo para principiantes”, mientras que Vite es más rápido y moderno,
pero requiere entender un poco más de configuración.
*/