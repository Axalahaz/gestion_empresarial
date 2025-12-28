import Nav from 'react-bootstrap/Nav';
import Button from 'react-bootstrap/Button';

export const Navbar = ({ currentPage, setCurrentPage, handleLogout }) => {
    const pages = [
        { page: 'presentacion', label: 'Presentación' },
        { page: 'empleados', label: 'Empleados' },
        { page: 'departamentos', label: 'Departamentos' },
        { page: 'sucursales', label: 'Sucursales' },
        { page: 'proyectos', label: 'Proyectos' },
        { page: 'empleados_proyectos', label: 'Empleado - Proyecto' },
        { page: 'departamentos_sucursales', label: 'Departamento - Sucursal' },
    ];

    return (
        <Nav fill variant="tabs" className='mi-nav p-2 bg-light'>
            {pages.map((p) => (
                <Nav.Item
                    key={p.page}
                    onClick={() => setCurrentPage(p.page)}
                    active={currentPage === p.page} // activa el item
                    className={currentPage === p.page ? 'active' : ''}
                >
                {p.label}
                </Nav.Item>
            ))}
            <Button className='nav-button' onClick={handleLogout} variant="danger">Cerrar sesión</Button>
        </Nav>
    );
};