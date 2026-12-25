# Validación del Avance 1 — Boutique Calia
Fecha: 6 de noviembre de 2026

## Comprobado en este entorno
- La propuesta tiene 4 páginas PDF; incluye 8+ requerimientos funcionales y 3+ no funcionales.
- Los bocetos incluyen 4 páginas: inicio, inventario, detalle, formulario.
- Existen 3 interfaces de entidades relacionadas: Producto, Categoria y Venta.
- El prototipo tiene strict activado, repositorio genérico, herencia/polimorfismo, 5 registros por entidad y 2 reglas por entidad.
- `tsc -p tsconfig.json` del prototipo: exitoso (Node v22.16.0, tsc del entorno).
- `node dist/main.js`: exitoso; la venta válida reduce stock de 10 a 8 y la venta de 999 unidades es rechazada.
- Frontend contiene 3 componentes standalone e interpolación de producto con getter.
- Se agregó frontend/public/.gitkeep para satisfacer la carpeta de recursos de angular.json.

## SIN verificar todavía (no afirmar como completados)
1. Angular: no fue posible `npm install` en este entorno (sin acceso al registro npm). Ejecutar en el equipo del estudiante y verificar `npm run build` y `npm start`.
2. GitHub: no existe URL real; añadirla a la portada PDF y DOCX, subir código, conservar commits auténticos. La rúbrica requiere al menos 5 commits, a lo largo del curso.
3. Aprobación del tema Boutique Calia por parte del docente: no hay confirmación en archivos.
4. Creación original de componentes mediante Angular CLI: el código tiene estructura compatible pero no puede probarse el uso previo de `ng new`/`ng generate`.

## Comandos de verificación en Windows (Visual Studio Code)
Abre la carpeta `prototipo-ts` en terminal:
```
npm install
npm run build
npm start
```
Abre otra terminal en `frontend`:
```
npm install
npm run build
npm start
```
En el navegador: http://localhost:4200

Si algo falla, NO subirlo sin corregir; copia el texto del error para identificar la causa.
