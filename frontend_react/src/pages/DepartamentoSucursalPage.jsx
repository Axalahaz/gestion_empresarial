import { useCrud } from '../hooks/useCrud.js';
import { GenericForm } from '../components/GenericForm.jsx';
import { GenericTable } from '../components/GenericTable.jsx';
import { useEffect, useState } from 'react';
import Api from '../api/ConexionCrudApi.js';
import { FormEditingModal } from '../components/FormEditingModal.jsx';
import Card from 'react-bootstrap/Card';

export const DepartamentoSucursalPage = ({ token }) => {
  const [departamentos, setDepartamentos] = useState([]);
  const [sucursales, setSucursales] = useState([]);
  const formEntity = { departamento:'0', sucursal:'0' };

  // Campos del formulario
  const campos = [
    { atributo: 'departamento', label: 'Departamento', type: 'select', opciones: departamentos },
    { atributo: 'sucursal', label: 'Sucursal', type: 'select', opciones: sucursales },
  ];

  const campos_tabla = [
            { atributo: 'departamento_nombre', label: 'Departamento' },
            { atributo: 'departamento_descripcion', label: 'Descripcion' },
            { atributo: 'sucursal_nombre', label: 'Sucursal' },
            { atributo: 'sucursal_direccion', label: 'Dirección' },
  ]

  const { items, form, errorMessage, setForm, handleSubmit, handleEdit, handleDelete } = useCrud(formEntity, "/departamentos_sucursales", token);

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


  // ---------------- Cargar datos del back ---------------- 
  useEffect(() => {
    if (!token) return;
    const load = async () => {
      try {
        const depData = await Api.getAllData('/departamentos', token);
        const sucData = await Api.getAllData('/sucursales', token);

        setDepartamentos(
          depData.map(d => ({
            value: d.id,
            label: `${d.nombre} - ${d.descripcion}`,
            labelNombre: d.nombre,
            labelDescripcion: d.descripcion,
          }))
        );

        setSucursales(
          sucData.map(s => ({
            value: s.id,
            label: `${s.nombre} - ${s.direccion}`,
            labelNombre: s.nombre,
            labelDireccion: s.direccion,
          }))
        );
      } catch (err) {
        console.error("Error cargando opciones de selects:", err);
      }
    };
    load();
  }, [token]);

  // ---------------- Transformación para tabla ----------------
  const itemsTabla = items.map(item => {
    const dep = departamentos.find(d => Number(d.value) === Number(item.departamento));
    const suc = sucursales.find(s => Number(s.value) === Number(item.sucursal));

    return {
      ...item,
      departamento_nombre: dep?.labelNombre || "",
      departamento_descripcion: dep?.labelDescripcion || "",
      sucursal_nombre: suc?.labelNombre || "",
      sucursal_direccion: suc?.labelDireccion || "",
    };
  });


  // ---------------- MODAL ----------------
  const [showModal, setShowModal] = useState(false);
    const [editForm, setFormEdit] = useState(form);
    const [modalMessage, setModalMessage] = useState("");

  const abrirModalEdicion = (item) => {
      console.log("Abrir modal item:", item);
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
            delete formSend.departamento_nombre;
            delete formSend.departamento_descripcion;
            delete formSend.sucursal_nombre;
            delete formSend.sucursal_direccion;

            formSend.departamento = Number(formSend.departamento);
            formSend.sucursal = Number(formSend.sucursal);
            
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
          <Card.Title  className="card-titulo fs-3 fw-normal text-center p-0">Gestión de Departamento- Sucursal</Card.Title>
          <GenericForm 
                form={form} 
                setForm={setForm} 
                handleSubmit={handleSubmit} 
                campos={campos}
                errorMessage={codigoError}
                editing={false}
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
}
