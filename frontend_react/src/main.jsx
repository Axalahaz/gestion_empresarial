import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/App.css';


const container = document.getElementById('root'); /* js puro, seleccion del elemento del DOM con ese id */
const root = createRoot(container); /* conexion entre React y el DOM real, raíz de renderizado concurrente */
root.render( /* metodo que renderiza el componente indicado dentro del contendor*/
  <StrictMode>
    <App />
  </StrictMode>,
);