DROP DATABASE IF EXISTS empresa_bd;
CREATE DATABASE empresa_bd CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE empresa_bd;

-- 🏢 Tabla: Sucursales
CREATE TABLE sucursales (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo INT UNIQUE NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(255),
    ciudad VARCHAR(100),
    telefono VARCHAR(50),
    email VARCHAR(100)
);

-- 🧮 Tabla: Departamentos
CREATE TABLE departamentos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo INT UNIQUE NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    descripcion VARCHAR(255),
    presupuesto_anual DECIMAL(12,2),
    fecha_creacion DATE
);

-- 🔗 Tabla intermedia: Departamentos - Sucursales
CREATE TABLE departamentos_sucursales (
    id INT AUTO_INCREMENT PRIMARY KEY,
    departamento_id INT NOT NULL,
    sucursal_id INT NOT NULL,
    FOREIGN KEY (departamento_id) REFERENCES departamentos(id) ON DELETE CASCADE,
    FOREIGN KEY (sucursal_id) REFERENCES sucursales(id) ON DELETE CASCADE,
    UNIQUE (departamento_id, sucursal_id)
);

-- 📌 Tabla de Puestos
CREATE TABLE puestos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo INT UNIQUE NOT NULL,
    nombre VARCHAR(100) NOT NULL UNIQUE
);

-- 📌 Tabla de Roles (categorías)
CREATE TABLE roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo INT UNIQUE NOT NULL,
    nombre VARCHAR(50) UNIQUE NOT NULL
);

-- 👤 Tabla: Empleados
CREATE TABLE empleados (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo INT UNIQUE NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    rol_id INT NOT NULL,
    puesto_id INT NOT NULL,
    salario DECIMAL(12,2),
    departamento_id INT NOT NULL,
    sucursal_id INT NOT NULL,
    FOREIGN KEY (rol_id) REFERENCES roles(id),
    FOREIGN KEY (puesto_id) REFERENCES puestos(id),
    FOREIGN KEY (departamento_id) REFERENCES departamentos(id),
    FOREIGN KEY (sucursal_id) REFERENCES sucursales(id)
);

-- 💼 Tabla: Proyectos
CREATE TABLE proyectos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo INT UNIQUE NOT NULL,
    nombre VARCHAR(150) NOT NULL,
    descripcion VARCHAR(255),
    fecha_inicio DATE,
    fecha_fin DATE,
    presupuesto DECIMAL(12,2)
);

-- 🔗 Tabla intermedia: Empleado-Proyecto
CREATE TABLE empleados_proyectos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    empleado_id INT,
    proyecto_id INT,
    FOREIGN KEY (empleado_id) REFERENCES empleados(id) ON DELETE CASCADE,
    FOREIGN KEY (proyecto_id) REFERENCES proyectos(id) ON DELETE CASCADE,
    UNIQUE (empleado_id, proyecto_id)
);

-- -----------------------------------------------------------------------------------------
-- DATA INSERTS
-- -----------------------------------------------------------------------------------------

INSERT INTO puestos (codigo, nombre) VALUES
(1, 'Analista de RRHH'),
(2, 'Analista Financiero'),
(3, 'Programador Backend'),
(4, 'Diseñador/a Gráfico/a'),
(5, 'Vendedor'),
(6, 'Coordinador/a de Logística'),
(7, 'Investigador/a'),
(8, 'Supervisor de Producción'),
(9, 'Atención al Cliente'),
(10, 'Analista de Compras'),
(11, 'Programador Frontend');

INSERT INTO roles (codigo, nombre) VALUES
(1, 'Trainee'),
(2, 'Junior'),
(3, 'Semisenior'),
(4, 'Senior');

-- 🏢 Sucursales
INSERT INTO sucursales (codigo, nombre, direccion, ciudad, telefono, email) VALUES
(1,'Central', 'Av. Corrientes 1234', 'Buenos Aires', '011-4000-0001', 'central@empresa.com'),
(2,'Norte', 'Av. San Martín 890', 'Rosario', '0341-400-0002', 'norte@empresa.com'),
(3,'Sur', 'Calle Mitre 560', 'Bahía Blanca', '0291-400-0003', 'sur@empresa.com'),
(4,'Oeste', 'Av. Rivadavia 10500', 'Morón', '011-4000-0004', 'oeste@empresa.com'),
(5,'Este', 'Ruta 2 Km 35', 'La Plata', '0221-400-0005', 'este@empresa.com'),
(6,'Patagonia', 'Av. Belgrano 101', 'Bariloche', '0294-400-0006', 'patagonia@empresa.com'),
(7,'Cuyo', 'Calle Sarmiento 500', 'Mendoza', '0261-400-0007', 'cuyo@empresa.com'),
(8,'Litoral', 'Bv. Oroño 1200', 'Santa Fe', '0342-400-0008', 'litoral@empresa.com'),
(9,'Andina', 'Av. Libertador 900', 'San Juan', '0264-400-0009', 'andina@empresa.com'),
(10,'Norte Grande', 'Calle Tucumán 200', 'Salta', '0387-400-0010', 'nortegrande@empresa.com');

-- 🧮 Departamentos
INSERT INTO departamentos (codigo, nombre, descripcion, presupuesto_anual, fecha_creacion) VALUES
(1,'Recursos Humanos', 'Gestión del personal y reclutamiento', 1200000, '2020-02-01'),
(2,'Finanzas', 'Administración contable y financiera', 2500000, '2019-05-10'),
(3,'Sistemas', 'Desarrollo y soporte técnico', 3000000, '2021-07-15'),
(4,'Marketing', 'Publicidad y comunicación', 1800000, '2021-09-01'),
(5,'Ventas', 'Comercialización de productos', 2000000, '2019-03-20'),
(6,'Logística', 'Distribución y transporte', 1700000, '2020-11-10'),
(7,'Investigación', 'Desarrollo de nuevos productos', 2200000, '2022-01-05'),
(8,'Producción', 'Fabricación y control de calidad', 2600000, '2020-04-18'),
(9,'Atención al Cliente', 'Soporte postventa y reclamos', 1300000, '2021-10-20'),
(10,'Compras', 'Adquisición de insumos y materiales', 1500000, '2022-03-15');

-- 🔗 Relación Departamentos - Sucursales
INSERT INTO departamentos_sucursales (departamento_id, sucursal_id) VALUES
(1,1),(1,2),(2,1),(2,3),(3,2),(3,4),(4,3),(5,4),
(6,5),(7,6),(8,7),(9,8),(10,9),(10,10);

-- 👤 Empleados
INSERT INTO empleados (codigo, nombre, apellido, rol_id, puesto_id, salario, departamento_id, sucursal_id) VALUES
(1, 'Juan', 'Pérez', 3, 1, 180000, 1, 1),
(2, 'María', 'Gómez', 4, 2, 250000, 2, 1),
(3, 'Luis', 'Martínez', 3, 3, 320000, 3, 2),
(4, 'Carla', 'Fernández', 3, 4, 210000, 4, 3),
(5, 'Ricardo', 'López', 2, 5, 190000, 5, 4),
(6, 'Ana', 'Rodríguez', 4, 6, 230000, 6, 5),
(7, 'Sofía', 'Morales', 3, 7, 260000, 7, 6),
(8, 'Pablo', 'Díaz', 4, 8, 240000, 8, 7),
(9, 'Laura', 'Torres', 2, 9, 170000, 9, 8),
(10, 'Gustavo', 'Herrera', 3, 10, 200000, 10, 9),
(11, 'Elena', 'Suárez', 1, 1, 165000, 1, 2),
(12, 'Hernán', 'Vega', 3, 2, 275000, 2, 3),
(13, 'Valeria', 'Castro', 2, 3, 310000, 3, 4),
(14, 'Tomás', 'Aguirre', 2, 4, 190000, 4, 3),
(15, 'Diego', 'Benítez', 3, 5, 215000, 5, 4),
(16, 'Natalia', 'Campos', 3, 6, 225000, 6, 5),
(17, 'Ezequiel', 'Santos', 1, 7, 235000, 7, 6),
(18, 'Micaela', 'Ramírez', 2, 8, 195000, 8, 7),
(19, 'Javier', 'Ortiz', 1, 9, 165000, 9, 8),
(20, 'Camila', 'Funes', 2, 10, 205000, 10, 10),
(21, 'Jessica', 'Gonzales', 4, 11, 400000, 3, 2);

-- 💼 Proyectos
INSERT INTO proyectos (codigo, nombre, descripcion, fecha_inicio, fecha_fin, presupuesto) VALUES
(1,'Implementación ERP', 'Sistema integral de gestión empresarial', '2022-01-10', '2022-12-15', 1500000),
(2,'Campaña Digital 2023', 'Estrategia publicitaria en redes', '2023-03-01', '2023-06-30', 500000),
(3,'Nuevo Producto Línea Verde', 'Desarrollo de producto ecológico', '2023-04-15', '2024-01-31', 1200000),
(4,'Optimización de Logística', 'Mejora en rutas y almacenes', '2022-09-01', '2023-02-28', 800000),
(5,'Modernización de Planta', 'Actualización de equipamiento', '2021-08-10', '2023-12-31', 2500000),
(6,'CRM Comercial', 'Sistema de seguimiento de clientes', '2023-01-20', '2023-11-15', 700000),
(7,'Automatización QA', 'Pruebas automáticas de calidad', '2022-06-05', '2023-05-10', 900000),
(8,'Rediseño Web Corporativa', 'Nuevo portal institucional', '2023-05-01', '2023-09-15', 400000),
(9,'Expansión Regional', 'Apertura de nuevas sucursales', '2023-02-01', '2024-04-01', 3000000),
(10,'Migración Cloud', 'Infraestructura a la nube AWS', '2022-11-01', '2023-08-30', 1100000);

-- 🔗 Relación Empleado-Proyecto (ahora incluye rol_id)
INSERT INTO empleados_proyectos (empleado_id, proyecto_id) VALUES
(1, 1), (2, 1), (3, 10), (3, 7), (4, 2),
(5, 9), (6, 4), (7, 3), (8, 5), (9, 6),
(10, 8), (2, 5), (1, 2), (8, 9), (4, 10);
