import { useEffect, useState } from "react"; 
import { useCrud } from '../hooks/useCrud.js';
import { GenericForm } from '../components/GenericForm.jsx';
import { GenericTable } from '../components/GenericTable.jsx';
import Card from 'react-bootstrap/Card';
import {FormEditingModal} from '../components/FormEditingModal.jsx'

export const ProyectosPage = ({ token }) => {

    const formEntity = {
        codigo: '',
        codigoAuto: true,
        nombre: '',
        descripcion: '',
        fecha_inicio: '',
        fecha_fin: '',
        presupuesto: ''
    };
    const campos = [
        { atributo: 'codigo', label: 'Codigo'},
        { atributo: 'nombre', label: 'Nombre' },
        { atributo: 'descripcion', label: 'Descripcion' },
        { atributo: 'fecha_inicio', label: 'Fecha Inicio', type: 'date' },
        { atributo: 'fecha_fin', label: 'Fecha Fin', type: 'date' },
        { atributo: 'presupuesto', label: 'Presupuesto', type: 'number' },
    ];

    const { items, form, errorMessage, setForm, handleSubmit, handleEdit, handleDelete } = useCrud(formEntity, '/proyectos', token);
    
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

            console.log(formSend)
            await handleEdit(formSend); // enviamos objeto limpio
            setShowModal(false);
        } catch (err) {
            console.error("Error al editar:", err);
        }
    };

    return (
        <Card className="mi-card rounded-5 p-4">
        <Card.Header className="bg-white border-0 p-0">
            <Card.Title  className="card-titulo fs-3 fw-normal text-center ">Gestión de Proyectos</Card.Title>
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
