import { useState, useEffect, useCallback } from 'react';
import Api from '../api/ConexionCrudApi.js';


export function useCrud(formEntity, recurso, token) {
    // Creacion de variables que guardan los datos en memoria
    // Evitan recurrir a la BD para cargar datos
    // funcion asociada fuerza un re-render
    const [items, setItems] = useState([]);
    const [form, setForm] = useState(formEntity);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        if (!token) return; // si no se inicio sesion no se ejecuta
        const fetchData = async () =>{
        try{
            const json = await Api.getAllData(recurso, token);
            setItems(json);
        } catch(error) {
            console.error(`Error cargando ${recurso}:`, error);
        };
        };
        fetchData();
    }, [token, recurso]); 

    // useCallback para evitar ejecutar la funcion en cada render
    const handleSubmit = useCallback(async (e) => {
        e.preventDefault(); // detiene por defecto el envio del formulario
        const formSend = { ...form };
        try {
            // si el código es automático, NO enviarlo
            if (formSend.codigoAuto) {
                delete formSend.codigo;
            }
            delete formSend.codigoAuto;
            const newItem = await Api.createData(formSend, recurso, token);
            setItems(original => [...original, newItem]); //se agrega al estado, actualiza la UI
            setForm(formEntity); // reseteo
            setErrorMessage(''); // por si el codigo esta mal
        } catch (error) {
            console.error(`Error creando ${recurso}:`, error);
            setErrorMessage(error.message); // {message: '{codigo: ['...']}'}
        };
    }, [form, token, recurso]);

    const handleEdit = useCallback(async(item) => {
        try {
            const itemEdit = await Api.updateData(item, recurso, token);
            setItems(original => original.map(e => e.id === itemEdit.id ? itemEdit : e));
            setErrorMessage(''); 
        } catch (error) {
            let mensaje = '';
            try {
                // Intentamos parsear JSON
                const parsed = JSON.parse(error.message);
                mensaje = parsed.codigo ? parsed.codigo[0] : `Error actualizando ${recurso}`;
            } catch {
                // Si no es JSON, tomamos el texto plano
                mensaje = error.message;
            }
            setErrorMessage(mensaje);
        };
    }, [token, recurso]);

    const handleDelete = useCallback(async (emp) => {
        try {
            if(!window.confirm(`¿Eliminar a ${emp.codigo}?`)) return;
            await Api.deleteData(emp.id, recurso, token);
            setItems(original => original.filter(e => e.id !== emp.id));
        } catch (error) {
            console.error(`Error eliminando ${recurso}:`, error);
            return error;
        };
    }, [token, recurso]);

    return { items, form, errorMessage, setForm, handleSubmit, handleEdit, handleDelete};
}