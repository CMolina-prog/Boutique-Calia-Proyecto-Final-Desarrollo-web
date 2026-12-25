# Boutique Calia - Sistema de gestión de inventario

## 1. Descripción del proyecto

Boutique Calia es una aplicación web desarrollada como proyecto final
del curso ECN-24 Desarrollo Web. Su propósito es facilitar la organización y el control 
del inventario de una tienda de ropa y accesorios. 
El sistema permite registrar, consultar, modificar y eliminar productos y categorías, 
además de realizar búsquedas, aplicar filtros y consultar estadísticas del inventario.

## 2. Tecnologías utilizadas

- Angular y TypeScript: desarrollo de la interfaz.
- Node.js y Express: desarrollo del servidor y la API REST.
- MongoDB: almacenamiento de la información.
- Mongoose: modelos y validaciones de la base de datos.
- HTML y CSS: estructura y diseño de la aplicación.
- Git y GitHub: control de versiones.

## 3. Requisitos de instalación

- Node.js y npm.
- MongoDB.
- MongoDB Shell (mongosh).
- Git.
- Visual Studio Code (recomendado).
- Navegador web actualizado.

## 4. Estructura del proyecto

- frontend/: aplicación desarrollada en Angular.
- backend/: servidor, rutas, controladores y modelos.
- datos/: script de carga de datos iniciales.
- docs/: documentación técnica y manual de usuario.
- prototipo-ts/: prototipo desarrollado en el primer avance.

## 5. Instalación y ejecución

### 5.1. Configuración del backend

Abrir una terminal en la carpeta principal del proyecto y ejecutar:

    cd backend
    npm install

Crear una copia del archivo .env.ejemplo con el nombre .env.

La configuración local es la siguiente:

    PORT=3000
    MONGODB_URI=mongodb://127.0.0.1:27017/boutique_calia
    FRONTEND_URL=http://localhost:4200

Verificar que MongoDB se encuentre en ejecución.

### 5.2. Carga de datos iniciales

Desde la carpeta principal del proyecto, ejecutar:

    mongosh --file datos/semilla.js

El script registra 10 categorías, 12 productos y 5 ventas de ejemplo.

Importante: este procedimiento elimina los datos existentes de las
colecciones utilizadas antes de cargar los registros iniciales.
Debe ejecutarse únicamente en la base de datos de pruebas.

### 5.3. Iniciar el backend

Desde la carpeta backend, ejecutar:

    npm run dev

El servidor estará disponible en:

http://localhost:3000/api

### 5.4. Iniciar el frontend

Abrir una segunda terminal desde la carpeta principal y ejecutar:

    cd frontend
    npm install
    npm start

Ingresar desde el navegador a:

http://localhost:4200

Ambos servidores deben permanecer en ejecución mientras se utiliza
la aplicación.

## 6. Funcionalidades principales

- Consulta del resumen del inventario.
- Registro de productos.
- Consulta del detalle de cada producto.
- Edición y eliminación de productos.
- Búsqueda por nombre.
- Filtro por categoría.
- Identificación de productos con existencias bajas.
- Registro, edición y eliminación de categorías.
- Validación de formularios y manejo de errores.

## 7. Rutas de la API

| Método | Ruta | Función |
|--------|------|---------|
| GET | /api | Verificar funcionamiento |
| GET | /api/productos | Listar productos |
| GET | /api/productos/:id | Consultar producto |
| POST | /api/productos | Registrar producto |
| PUT | /api/productos/:id | Actualizar producto |
| DELETE | /api/productos/:id | Eliminar producto |
| GET | /api/categorias | Listar categorías |
| GET | /api/categorias/:id | Consultar categoría |
| POST | /api/categorias | Registrar categoría |
| PUT | /api/categorias/:id | Actualizar categoría |
| DELETE | /api/categorias/:id | Eliminar categoría |
| GET | /api/productos?categoria=:id | Filtrar productos |
| GET | /api/productos/resumen | Consultar estadísticas |

## 8. Base de datos

La base de datos boutique_calia utiliza MongoDB para almacenar
la información.

Las entidades principales son productos y categorías, se establece
una relación de uno a muchos, ya que una categoría puede contener
varios productos y cada producto pertenece a una categoría.

Los registros de ventas se conservan como datos de ejemplo de los
avances anteriores. La gestión de ventas no forma parte de las
funcionalidades implementadas en esta entrega.

## 9. Pruebas de funcionamiento

El archivo backend/peticiones.http contiene las peticiones utilizadas
para comprobar el funcionamiento de la API mediante la extensión
REST Client de Visual Studio Code.

Se incluyen pruebas de registro, consulta, actualización, eliminación,
filtros, estadísticas y manejo de errores.

Las peticiones que utilizan identificadores dinámicos deben ejecutarse
en el orden establecido en el archivo.

## 10. Uso de inteligencia artificial

Durante el desarrollo del proyecto se utilizó IA como herramienta
de apoyo para orientar la programación, comprender conceptos,
identificar errores y organizar la documentación.

## 11. Autora

Carolina Molina Guido

Curso: ECN-24 Desarrollo Web

Proyecto final - 2026

Boutique Calia es un caso ficticio desarrollado con fines académicos.