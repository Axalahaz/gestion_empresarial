import Card from 'react-bootstrap/Card';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

export const LoginForm = ({ credentials, setCredentials, handleLogin }) => {
    return (
        <div className="login-container">
            <Card className="rounded-2 shadow">
                <Card.Header className="bg-white border-0 p-0">
                    <Card.Title className="card-titulo fs-3 fw-normal text-center p-3">
                        Iniciar Sesión
                    </Card.Title>
                </Card.Header>
                <Card.Body>
                    <Form onSubmit={handleLogin}>
                        <FloatingLabel
                            controlId="floatingUsername"
                            label="Usuario"
                            className="mb-3"
                        >
                            <Form.Control
                                type="text"
                                placeholder="Usuario"
                                value={credentials.username}
                                onChange={(e) =>
                                    setCredentials({ ...credentials, username: e.target.value })
                                }
                                required
                            />
                        </FloatingLabel>

                        <FloatingLabel
                            controlId="floatingPassword"
                            label="Contraseña"
                            className="mb-3"
                        >
                            <Form.Control
                                type="password"
                                placeholder="Contraseña"
                                value={credentials.password}
                                onChange={(e) =>
                                    setCredentials({ ...credentials, password: e.target.value })
                                }
                                required
                            />
                        </FloatingLabel>

                        <div className="d-grid mt-3">
                            <Button type="submit" variant="success">
                                Entrar
                            </Button>
                        </div>
                    </Form>
                </Card.Body>
            </Card>
        </div>
    );
};