import { useState, useEffect } from "react";
import { useCrud } from "../hooks/useCrud";
import { GenericForm } from "../components/GenericForm";
import { GenericTable } from "../components/GenericTable";
import Card from 'react-bootstrap/Card';
import {FormEditingModal} from '../components/FormEditingModal.jsx'
import Api from '../api/ConexionCrudApi.js';

export const EmpleadoProyectoPage = ({ token }) => {
    const [empleados, setEmpleados] = useState([]);
    const [proyectos, setProyectos] = useState([]);

    const formEntity = { empleado: "0", proyecto: "0"};

    const campos = [
        {
            atributo: "empleado",
            label: "Empleado",
            type: "select",
            opciones: empleados
        },
        {
            atributo: "proyecto",
            label: "Proyecto",
            type: "select",
            opciones: proyectos
        },
    ];

    const campos_tabla = [
            { atributo: 'empleado_nombre', label: 'Empleado' },
            { atributo: 'rol_nombre', label: 'Rol' },
            { atributo: 'puesto_nombre', label: 'Puesto' },
            { atributo: 'proyecto_nombre', label: 'Proyecto' },
            { atributo: 'proyecto_descripcion', label: 'Descripcion' },
    ]

    const {
        items, form, setForm, errorMessage,
        handleSubmit, handleEdit, handleDelete
    } = useCrud(formEntity, "/empleados_proyectos", token);


    let codigoError = null;
    let mensajeError = '';
    
    // ---------------- Si codigo ya existe en la BD ---------------- 
    if (errorMessage) {
        try {
            const parsed = JSON.parse(errorMessage);
            codigoError = parsed?.codigo?.[0] || null;
        } catch {
            mensajeError = errorMessage; 
        }
    }

    // ---------------- MODAL ----------------
    const [showModal, setShowModal] = useState(false);
    const [editForm, setFormEdit] = useState(form);
    

    const abrirModalEdicion = (item) => {
        console.log(item)
        setFormEdit({...item})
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
            delete formSend.empleado_nombre;
            delete formSend.rol_nombre;
            delete formSend.puesto_nombre;
            delete formSend.proyecto_nombre;
            delete formSend.proyecto_descripcion;

            // convertir a números los FK
            formSend.empleado = Number(formSend.empleado);
            formSend.proyecto = Number(formSend.proyecto);

            console.log(formSend)
            await handleEdit(formSend); // enviamos objeto limpio
            setShowModal(false);
        } catch (err) {
            console.error("Error al editar:", err);
        }
    };

    // --------------------
    useEffect(() => {
        if (!token) return;

        const cargarCatalogos = async () => {
            try {
                const e = await Api.getAllData('/empleados', token);
                const p = await Api.getAllData('/proyectos', token);

                // adaptamos las opciones al formato del GenericForm
                setEmpleados(e.map(emp => ({
                    value: emp.id,
                    label: `${emp.nombre} - ${emp.rol_nombre} - ${emp.puesto_nombre}`,
                    labelNombre: emp.nombre,
                    labelRol: emp.rol_nombre,
                    labelPuesto: emp.puesto_nombre
                })));

                setProyectos(p.map(proy => ({
                    value: proy.id,
                    label: `${proy.nombre} - ${proy.descripcion}`,
                    labelNombre: proy.nombre,
                    labelDescripcion: proy.descripcion
                })));
            } catch (e) {
                console.error("Error en carga de selects:", e);
            }
        };
        cargarCatalogos();
    }, [token]);

    // ---------------- Transformación para tabla ----------------
    const itemsTabla = items.map(item => {
        const emp = empleados.find(d => Number(d.value) === Number(item.empleado));
        const proj = proyectos.find(s => Number(s.value) === Number(item.proyecto));

        return {
        ...item,
        empleado_nombre: emp?.labelNombre || "",
        rol_nombre: emp?.labelRol || "",
        puesto_nombre: emp?.labelPuesto || "",
        proyecto_nombre: proj?.labelNombre || "",
        proyecto_descripcion: proj?.labelDescripcion || "",
        };
    });

    return (
        <Card className="mi-card rounded-5 p-4">
            <Card.Header className="bg-white border-0 p-0">
                <Card.Title  className="card-titulo fs-3 fw-normal text-center ">Gestión de Empleado - Proyecto</Card.Title>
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
                    items={itemsTabla} 
                    campos={campos_tabla} 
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
                    editing={true}
                    />
            </Card.Body>
        </Card>
    );
};
