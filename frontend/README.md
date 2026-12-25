# Angular inicial

Proyecto de inicio preparado como workspace Angular standalone (CSS, sin SSR ni rutas).
Componentes: encabezado, inicio y pie-pagina. Tres interfaces en `src/app/models/`.

## Para instalar/ejecutar en una computadora con Internet
1. Instale Node.js compatible con Angular 21 (Node 20.19+ o 22.12+).
2. Entre a esta carpeta y ejecute `npm install`.
3. Ejecute `npm start` y abra `http://localhost:4200`.

**Validación pendiente**: el entorno usado para preparar este proyecto no tiene acceso
al registro de npm para instalar Angular, por lo que no se pudo comprobar el arranque.
Se recomienda ejecutar el proyecto y, si el docente exige generación con CLI, crearlo
mediante `npx @angular/cli@21 new frontend --style=css --ssr=false --routing=false`,
conservar estos archivos en `src/app`, y probar con `ng serve`.


## Avance 2 - Implementación funcional

### Estudiante

Carolina Molina Guido

### Funcionalidades desarrolladas

- Navegación entre páginas mediante rutas de Angular.
- Consulta y búsqueda de productos.
- Registro, edición y eliminación de productos.
- Consulta del detalle de cada producto.
- Componente reutilizable para mostrar productos.
- Control visual de existencias.
- Manejo de errores y estados de carga.
- Página de error 404.
- Modelo de datos documental en MongoDB.

### Ejecutar el proyecto

Desde la carpeta principal del repositorio:

```bash
cd frontend
npm install
npm start -- --port 4201
```

En una segunda terminal, desde la carpeta frontend:

```bash
npx json-server --watch db.json --port 3001 --delay 800
```

Dirección de la aplicación:

http://localhost:4201

Dirección de la API simulada:

http://localhost:3001

### Base de datos MongoDB

El modelo de datos está ubicado en docs/modelo-datos.md.

Para cargar los datos iniciales, ejecutar desde la carpeta
principal del proyecto:

```bash
mongosh "mongodb://localhost:27017" --file datos/semilla.js
```

Datos iniciales:

- 5 categorías.
- 8 productos.
- 5 ventas.

### Alcance del avance

Angular utiliza JSON Server como API simulada.
El modelo y la semilla de MongoDB se presentan por separado.

La eliminación de productos todavía no verifica si existen
ventas asociadas, por lo que las pruebas de eliminación
se realizan con productos nuevos sin ventas registradas.