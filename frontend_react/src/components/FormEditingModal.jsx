import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { FaCheck, FaTimes  } from 'react-icons/fa';

export const FormEditingModal = ({ 
    show, 
    onClose, 
    onSave, 
    form, 
    setForm, 
    campos, 
    errorMessage,
    titulo = "Formulario de edición" }) => {

    // Evitamos el submit tradicional, usamos onSave
    const handleSubmit = (e) => {
        e.preventDefault();
        onSave();
    };

    return (
        <Modal
            size="xl"
            show={show}
            onHide={onClose}
            aria-labelledby="editar-modal"
            centered
        >
            <Modal.Header className="bg-light border-bottom-1">
                <Modal.Title id="editar-modal" className="w-100 text-center text-secondary fs-3">
                {titulo}
                </Modal.Title>
            </Modal.Header>

            <Modal.Body className="center">
                <form onSubmit={handleSubmit} className="modal-form-edit row g-1 mb-1">
                    {campos.map(c => (
                    <div className="d-flex align-items-center" key={c.atributo}>
                        <label className="fw-bold me-4 text-end">
                            {c.label}:
                        </label>
                        {c.atributo === 'codigo' ? (
                                <input
                                    className="form-control bg-light, text-center "
                                    value={form.codigo}
                                    onChange={e => setForm({ ...form, [c.atributo]: e.target.value })}
                                    readOnly
                                    style={{ cursor: 'not-allowed' }} 
                                />
                        ) : c.type === 'select' ? (
                            <select
                                className="form-control text-center "
                                value={form[c.atributo]}
                                onChange={e => setForm({ ...form, [c.atributo]: Number(e.target.value) })} 
                                required
                            >
                                <option value="" disabled>
                                    {form[c.atributo+"_nombre"] || `Seleccione ${c.label}`}
                                </option>
                                {c.opciones?.map(op => (
                                    <option key={op.value} value={op.value}>
                                        {op.label}
                                    </option>
                                ))}
                            </select>
                        ) : (
                                <input
                                    className="form-control text-center"
                                    type={c.type || 'text'}
                                    placeholder={c.label}
                                    value={form[c.atributo] ?? ""}
                                    onChange={e => setForm({ ...form, [c.atributo]: e.target.value })}
                                    required
                                />
                        )}
                    </div>
                    ))}
                    {errorMessage && <div style={{ color: 'red', marginTop: '5px' }}>{errorMessage}</div>}
                </form>
            </Modal.Body>
            <Modal.Footer className="d-flex justify-content-center border-top-0">
                    <Button variant="secondary" onClick={onClose}>
                        <FaTimes />
                    </Button>
                    <Button type="submit" variant="primary" onClick={onSave}>
                        <FaCheck />
                    </Button>
            </Modal.Footer>
        </Modal>
    );
}