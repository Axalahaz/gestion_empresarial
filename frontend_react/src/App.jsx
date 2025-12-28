import { useState, useEffect } from 'react';
import { LoginForm } from './components/LoginForm.jsx';
import { useLogin } from './hooks/useLogin.js';
import { Navbar } from './components/Navbar.jsx';

import { Presentacion } from './pages/Presentacion.jsx';
import { EmpleadosPage } from './pages/EmpleadosPage.jsx';
import { DepartamentosPage } from './pages/DepartamentosPage.jsx';
import { SucursalesPage } from './pages/SucursalesPage.jsx';
import { ProyectosPage } from './pages/ProyectosPage.jsx';
import { EmpleadoProyectoPage } from './pages/EmpleadoProyectoPage.jsx';
import { DepartamentoSucursalPage } from './pages/DepartamentoSucursalPage.jsx';

import { jwtDecode } from "jwt-decode";
import { SessionExpiredModal } from './components/SessionExpiredModal.jsx';


function App() {
  const { credentials, setCredentials, handleLogin } = useLogin();
  const [currentPage, setCurrentPage] = useState('presentacion'); // para navbar
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token, setToken] = useState({refresh:'', access:''});
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const access = sessionStorage.getItem("access");
    const refresh = sessionStorage.getItem("refresh");
    if (access && refresh) {
      setToken({ access, refresh });
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => { // verifica vencimiento
    if (!token.access) return;
    let interval;
    const checkExpiration = () => {
      try {
        // quiero obtener el tiempo del token
        const decoded = jwtDecode(token.access);
        const exp = decoded.exp * 1000; // convertir a milisegundos
        const now = Date.now();

        if (now >= exp) {
          clearInterval(interval); // detiene futuras verificaciones
          sessionStorage.clear();
          setToken({ refresh: '', access: '' }); 
          setShowModal(true);
        }
      } catch (err) {
        console.error("Error verificando expiración:", err);
      }
    };
  
    interval = setInterval(checkExpiration, 60 * 1000); // Verifica cada minuto
    return () => clearInterval(interval);
  }, [token.access]);

  const handleLoginWrapper = async (e) => {
    e.preventDefault();
    try {
      const jws = await handleLogin(e);
      setToken({ refresh:jws.refresh, access:jws.access });
      // detección pasiva del vencimiento del token
      sessionStorage.setItem("access", jws.access);
      sessionStorage.setItem("refresh", jws.refresh);
      setIsLoggedIn(true);
    } catch (err) {
      console.error(err);
    }
  };

  let pageComponent;
  switch (currentPage) {
    case 'empleados':
      pageComponent = <EmpleadosPage token={token.access} />;
      break;
    case 'departamentos':
      pageComponent = <DepartamentosPage token={token.access} />;
      break;
    case 'sucursales':
      pageComponent = <SucursalesPage token={token.access} />;
      break;
    case 'proyectos':
      pageComponent = <ProyectosPage token={token.access} />;
      break;
    case 'empleados_proyectos':
      pageComponent = <EmpleadoProyectoPage token={token.access} />;
      break;
    case 'departamentos_sucursales':
      pageComponent = <DepartamentoSucursalPage token={token.access} />;
      break;
    default:
      pageComponent = <Presentacion />;
  }

  const handleLogout = () => { // cerrado de sesion
      sessionStorage.clear();
      setToken({ access: '', refresh: '' });
      setIsLoggedIn(false);
      setShowModal(false);
  };

  if (!isLoggedIn) {
    return (
      <LoginForm 
        credentials={credentials} 
        setCredentials={setCredentials} 
        handleLogin={handleLoginWrapper} 
      />
    );
  }
  
  return (
    <div>
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        handleLogout={handleLogout}
      />
      <div style={{ padding: '20px' }}>
        {pageComponent}
      </div>

      <SessionExpiredModal
        show={showModal}
        onClose={handleLogout}
      />
    </div>
  );
}

export default App;