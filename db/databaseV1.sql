CREATE DATABASE IF NOT EXISTS tiendaBasica;

USE tiendaBasica;


CREATE TABLE categorias (
    idcategoria INT PRIMARY KEY AUTO_INCREMENT,
    nombrecategoria VARCHAR(20) UNIQUE,
    imagen VARCHAR(50)
);

INSERT INTO categorias (idcategoria, nombrecategoria, imagen) VALUES
(1, 'TVs', 'imagen1'),
(2, 'Móviles', 'imagen2'),
(3, 'PCs', 'imagen3');

CREATE TABLE productos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100),
    precio DECIMAL(10,2),
    idcategoria INT,
    FOREIGN KEY (idcategoria) REFERENCES categorias(idcategoria)
);

-- TVs
INSERT INTO productos (id, nombre, precio, idcategoria) VALUES
(1, 'Samsung QLED 55"', 799.99, 1),
(2, 'LG OLED CX 65"', 1299.00, 1),
(3, 'Sony Bravia 50"', 699.50, 1),
(4, 'Philips Ambilight 58"', 849.90, 1),
(5, 'Panasonic LED 40"', 499.99, 1),
(6, 'Hisense ULED 55"', 599.00, 1),
(7, 'TCL Roku TV 43"', 379.99, 1),
(8, 'Sharp Aquos 60"', 899.00, 1),
(9, 'Vizio Smart TV 50"', 549.00, 1),
(10, 'Samsung The Frame 32"', 449.99, 1);

-- Móviles
INSERT INTO productos (id, nombre, precio, idcategoria) VALUES
(11, 'iPhone 15 Pro', 1199.00, 2),
(12, 'Samsung Galaxy S23', 999.99, 2),
(13, 'Google Pixel 8', 899.00, 2),
(14, 'Xiaomi 13 Pro', 799.00, 2),
(15, 'OnePlus 11', 749.00, 2),
(16, 'Motorola Edge 40', 699.00, 2),
(17, 'Sony Xperia 5 V', 849.00, 2),
(18, 'Huawei P60 Pro', 899.00, 2),
(19, 'Realme GT Neo 5', 649.00, 2),
(20, 'Honor Magic5', 799.00, 2);

-- PCs
INSERT INTO productos (id, nombre, precio, idcategoria) VALUES
(21, 'MacBook Pro 14"', 1999.00, 3),
(22, 'Dell XPS 13', 1399.00, 3),
(23, 'HP Spectre x360', 1299.00, 3),
(24, 'Lenovo ThinkPad X1', 1499.00, 3),
(25, 'Asus ROG Zephyrus', 1799.00, 3),
(26, 'MSI Prestige 15', 1599.00, 3),
(27, 'Acer Swift 5', 1099.00, 3),
(28, 'Microsoft Surface Laptop 5', 1399.00, 3),
(29, 'Gigabyte Aero 16', 1899.00, 3),
(30, 'Alienware m16', 2099.00, 3);