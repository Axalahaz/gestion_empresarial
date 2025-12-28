import { useEffect, useState } from "react";
import Api from '../api/ConexionCrudApi.js';
import { useCrud } from '../hooks/useCrud.js';
import { GenericForm } from '../components/GenericForm.jsx'
import { GenericTable } from '../components/GenericTable.jsx'
import Card from 'react-bootstrap/Card';
import {FormEditingModal} from '../components/FormEditingModal.jsx'

export const EmpleadosPage = ({ token }) => {
    // guardamos los datos para generar menu en cascada
    const [roles, setRoles] = useState([]);
    const [puestos, setPuestos] = useState([]);
    const [departamentos, setDepartamentos] = useState([]);
    const [sucursales, setSucursales] = useState([]);

    const formEntity = { codigo:'', codigoAuto: true, nombre:'', apellido:'', rol:'0', puesto:'0', salario:'', departamento:'0', sucursal:'0'};
    const campos = [
        { atributo: 'codigo', label: 'Codigo' },
        { atributo: 'nombre', label: 'Nombre' }, // atributo es el nombre tal cual esta en la BD
        { atributo: 'apellido', label: 'Apellido' },
        { atributo: 'rol', label: 'Rol', type: 'select', opciones: roles },
        { atributo: 'puesto', label: 'Puesto', type: 'select', opciones: puestos },
        { atributo: 'salario', label: 'Salario', type: 'number' },
        { atributo: 'departamento', label: 'Departamento', type: 'select', opciones: departamentos },
        { atributo: 'sucursal', label: 'Sucursal', type: 'select', opciones: sucursales },
    ];

    const { items, form, errorMessage, setForm, handleSubmit, handleEdit, handleDelete } = useCrud(formEntity, '/empleados', token);
    
    let codigoError = null;
    let mensajeError = '';
    
    // ---------------- Si codigo ya existe en la BD ---------------- 
    if (errorMessage) {
        try {
            const parsed = JSON.parse(errorMessage);
            codigoError = parsed?.codigo?.[0] || null;
            // parsed?.codigo -> tiene valor?
            // / ?.[0] -> es un array o está vacío? 
        } catch {
            mensajeError = errorMessage; // texto plano
        }
    }

    // ---------------- MODAL ----------------
    const [showModal, setShowModal] = useState(false);
    const [editForm, setFormEdit] = useState(form);
    

    const abrirModalEdicion = (item) => {
        setFormEdit({...item});
        setShowModal(true);
    };

    const cerrarModal = () => {
        setShowModal(false);
        setFormEdit(editForm);
    };

    const guardarEdicion = async () => {
        try {
            // Creamos copia limpia para enviar al backend
            const formSend = { ...editForm };
            delete formSend.codigoAuto;
            delete formSend.rol_nombre;
            delete formSend.puesto_nombre;
            delete formSend.departamento_nombre;
            delete formSend.sucursal_nombre;

            // convertir a números los FK
            formSend.rol = Number(formSend.rol);
            formSend.puesto = Number(formSend.puesto);
            formSend.departamento = Number(formSend.departamento);
            formSend.sucursal = Number(formSend.sucursal);
            formSend.salario = Number(formSend.salario);

            console.log(formSend)
            await handleEdit(formSend); // enviamos objeto limpio
            setShowModal(false);
        } catch (err) {
            console.error("Error al editar:", err);
        }
    };

    // ---------------- Cargar: roles, puestos, etc ---------------- 
    useEffect(() => {
        if (!token) return;

        const cargarCatalogos = async () => {
            try {
                const r = await Api.getAllData('/roles', token);
                const p = await Api.getAllData('/puestos', token);
                const d = await Api.getAllData('/departamentos', token);
                const s = await Api.getAllData('/sucursales', token);

                // adaptamos las opciones al formato del GenericForm
                setRoles(r.map(e => ({ value: e.id, label: e.nombre })));
                setPuestos(p.map(e => ({ value: e.id, label: e.nombre })));
                setDepartamentos(d.map(e => ({ value: e.id, label: e.nombre })));
                setSucursales(s.map(e => ({ value: e.id, label: e.nombre })));

            } catch (err) {
                console.error("Error cargando catálogos:", err);
            }
        };
        cargarCatalogos();
    }, [token]);

    return (
        <Card className="mi-card rounded-5 p-4">
            <Card.Header className="bg-white border-0 p-0">
                <Card.Title  className="card-titulo fs-3 fw-normal text-center p-0">Gestión de Empleados</Card.Title>
                <GenericForm 
                    form={form} 
                    setForm={setForm} 
                    handleSubmit={handleSubmit} 
                    campos={campos}
                    errorMessage={codigoError}
                />
            </Card.Header>
            <Card.Body className="p-1">
                <GenericTable 
                    items={items} 
                    campos={campos} 
                    handleEdit={abrirModalEdicion} 
                    handleDelete={handleDelete} 
                    editing={false} 
                />
                <FormEditingModal
                    show={showModal}
                    onClose={cerrarModal}
                    onSave={guardarEdicion}
                    form={editForm}
                    setForm={setFormEdit}
                    campos={campos}
                    errorMessage={errorMessage} 
                    />
            </Card.Body>
        </Card>
    );
};