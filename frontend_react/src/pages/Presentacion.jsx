export const Presentacion = () => {
    return (
        <div className="presentacion">
            <h1>Proyecto de Gestión Empresarial</h1>
            <h3>Resumen general</h3>
            <p>Este proyecto tiene como objetivo digitalizar y centralizar la gestión de la empresa, incluyendo empleados, sucursales, departamentos, proyectos y sus relaciones. Permite crear, editar y consultar información de manera segura y controlada.</p>

            <h3>Entidades principales</h3>
            <ul>
                <li><strong>Empleados:</strong> Contiene información personal y laboral de cada empleado, incluyendo nombre, rol y puesto.</li>
                <li><strong>Proyectos:</strong> Define los proyectos de la empresa, con nombre, descripción y estado.</li>
                <li><strong>Departamentos:</strong> Representa las áreas de la empresa y permite asignar empleados a departamentos específicos.</li>
                <li><strong>Sucursales:</strong> Ubicaciones físicas de la empresa, vinculadas a departamentos y empleados.</li>
                <li><strong>Empleado_Proyecto:</strong> Relaciona empleados con proyectos específicos, mostrando el rol y puesto de cada empleado dentro de cada proyecto.</li>
                <li><strong>Departamento_Sucursal:</strong> Asocia departamentos a sucursales para reflejar la estructura física y organizativa de la empresa.</li>
            </ul>

            <h3>Funcionalidades clave</h3>
            <ul>
                <li><strong>Gestión de empleados:</strong> creación, edición y eliminación.</li>
                <li><strong>Gestión de proyectos:</strong> asignación de empleados y seguimiento de avance.</li>
                <li><strong>Gestión de departamentos y sucursales:</strong> control de estructura organizativa.</li>
                <li><strong>Relaciones controladas:</strong> asegurar que un empleado no esté asignado dos veces al mismo proyecto o departamento.</li>
                <li>Tablas y formularios dinámicos para una experiencia de usuario clara y eficiente.</li>
            </ul>

            <h3>Beneficios</h3>
            <ul>
                <li>Centralización de la información empresarial.</li>
                <li>Mayor control sobre asignaciones y roles.</li>
                <li>Prevención de duplicidades y errores administrativos.</li>
                <li>Facilita la planificación y seguimiento de proyectos y personal.</li>
            </ul>
        </div>
    );
};