# Modelo de datos - Boutique Calia

## 1. Descripción general

El sistema utiliza MongoDB para almacenar la información del inventario
de Boutique Calia. Las principales colecciones son productos y categorías,
las cuales permiten organizar los artículos de la tienda y facilitar
su administración.

## 2. Colección de categorías

| Campo | Tipo | Descripción |
|-------|------|-------------|
| _id | ObjectId | Identificador único |
| nombre | String | Nombre de la categoría |
| descripcion | String | Descripción opcional |
| estado | String | Activa o inactiva |
| createdAt | Date | Fecha de creación |
| updatedAt | Date | Fecha de actualización |

## 3. Colección de productos

| Campo | Tipo | Descripción |
|-------|------|-------------|
| _id | ObjectId | Identificador único |
| nombre | String | Nombre del producto |
| precioBase | Number | Precio del producto |
| stock | Number | Cantidad disponible |
| categoriaId | ObjectId | Referencia a la categoría |
| tipo | String | Prenda o accesorio |
| descripcion | String | Descripción opcional |
| createdAt | Date | Fecha de creación |
| updatedAt | Date | Fecha de actualización |

## 4. Relación entre las colecciones

La relación entre categorías y productos es de uno a muchos (1:N).
Una categoría puede contener varios productos, mientras que cada
producto pertenece a una categoría.

Se utiliza el campo categoriaId como referencia al identificador
de la categoría correspondiente.

## 5. Justificación del modelo

Se decidió almacenar los productos y las categorías en colecciones
separadas para evitar la duplicación de información y facilitar
la actualización de los registros. Esta organización también permite
realizar búsquedas y filtros por categoría.

## 6. Validaciones

- El nombre de los productos y categorías es obligatorio.
- El precio no puede ser negativo.
- El stock debe ser un número entero no negativo.
- Cada producto debe pertenecer a una categoría existente.
- El tipo de producto debe ser prenda o accesorio.
- El estado de una categoría debe ser activa o inactiva.
- No se permite eliminar categorías que tengan productos asociados.

## 7. Datos iniciales

El archivo datos/semilla.js contiene 10 categorías y 12 productos
para realizar las pruebas del sistema. También incluye 5 registros
de ventas de ejemplo, conservados de los avances anteriores.

La gestión de ventas no forma parte del alcance funcional
de esta entrega.