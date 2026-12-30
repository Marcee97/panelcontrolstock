CREATE TABLE IF NOT EXISTS productos_stock (
    id SERIAL PRIMARY KEY,
    marca VARCHAR(100),
    rodado VARCHAR(20),
    talle VARCHAR(30),
    color VARCHAR(50),
    precio NUMERIC(12,2),
    stock INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS repuestos_stock (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    marca VARCHAR(100),
    categoria_id INTEGER REFERENCES categorias(id),
    descripcion TEXT,
    sku VARCHAR(100) UNIQUE,
    precio_venta DECIMAL(10,2) DEFAULT 0,
    activo BOOLEAN DEFAULT TRUE,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);