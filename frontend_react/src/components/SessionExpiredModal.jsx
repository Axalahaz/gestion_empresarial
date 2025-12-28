import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { FaCheck } from 'react-icons/fa';

export const SessionExpiredModal = ({ show, onClose }) => {
    return (
        <Modal
            size="sm"
            show={show}
            onHide={onClose}
            aria-labelledby="session-expired-modal"
            centered
            backdrop="static" // evita cierre desde afuera
            keyboard={false} // cierre por tecla ESC
        >
        <Modal.Header className="bg-light border-bottom-1">
            <Modal.Title id="session-expired-modal" className="w-100 text-center text-secondary fs-5">
            ¡¡Sesión expirada!!
            </Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center text-muted">
            <p className="mb-0">Iniciar sesion nuevamente</p>
            <p className="mb-0"></p>
        </Modal.Body>
        <Modal.Footer className="d-flex justify-content-center border-top-0">
            <Button variant="outline-secondary" onClick={onClose} className="d-flex align-items-center gap-2 px-4" >
                <FaCheck />
            </Button>
        </Modal.Footer>
        </Modal>
    );
}