# Boutique Calia — Avance 1
**Curso:** ECN-24, Desarrollo web en entorno servidor  
**Estudiante:** Carolina Molina Guido  
**Fecha:** 6 de noviembre de 2026

## Descripción
Propuesta de sistema para organizar los productos, categorías y ventas de una boutique
ficticia, con validaciones para evitar vender más unidades de las disponibles.

## Arquitectura del proyecto
- `prototipo-ts/`: aplicación de consola TypeScript estricta, con 3 modelos, genéricos,
  polimorfismo, reglas y 5 datos de ejemplo de cada entidad.
- `frontend/`: estructura de Angular inicial, 3 componentes, interpolación, getter, CSS.
- `bocetos/`: cuatro pantallas conceptuales y flechas de navegación (PDF).
- `documentos/`: propuesta de 4 páginas para el Avance 1 (PDF y Word).

## Ejecutar el prototipo (PROBADO)
```bash
cd prototipo-ts
npm install
npm run build
npm start
```

## Ejecutar el frontend Angular (PENDIENTE DE PROBAR LOCALMENTE)
```bash
cd frontend
npm install
npm start
```
Abra http://localhost:4200 . El equipo que preparó este proyecto no pudo descargar
las dependencias de Angular, por ello se requiere ejecutar/validar en la computadora
antes de la entrega.

## Qué cubre este avance
- Tres interfaces (Producto, Categoria, Venta), `readonly`, propiedad opcional y uniones.
- Repositorio genérico `Repositorio<T extends Identificable>` con agregar, buscar, eliminar, filtrar.
- Clase abstracta `PoliticaPrecio` y subclases `PrecioPrenda`, `PrecioAccesorio`.
- Dos reglas por entidad principal, además de validar ventas con control de stock.
- Cuatro pantallas de planificación y proyecto Angular con tres componentes.

## GitHub y entrega
1. Crear repositorio privado o público con aprobación del docente sobre el tema.
2. Registrar al menos 5 commits descriptivos **reales** en distintas etapas de trabajo;
   no inventar un historial ni afirmar que ya existen.
3. Cambiar la leyenda `[ENLACE AL REPOSITORIO]` en el PDF de propuesta.
4. Entregar en Connect Campus la propuesta PDF, el enlace GitHub y este ZIP sin dependencias.

### Sugerencia de commits progresivos (al realizar trabajo real en cada etapa)
`git add .gitignore README.md && git commit -m "Documenta el proyecto Boutique Calia"`  
`git add prototipo-ts/src/models && git commit -m "Define modelos tipados de tres entidades"`  
`git add prototipo-ts/src/utils prototipo-ts/src/main.ts prototipo-ts/package* prototipo-ts/tsconfig.json && git commit -m "Agrega repositorio y reglas de negocio"`  
`git add bocetos documentos && git commit -m "Incluye propuesta y bocetos de navegación"`  
`git add frontend && git commit -m "Incorpora tres componentes de Angular"`

## Próximas etapas (NO son parte del Avance 1)
Avance 2: rutas, formularios, HTTP con json-server, pipes y modelo MongoDB.
Entrega final: API Express, Mongoose, persistencia y CRUD integrado.

## Verificación final
Consultar `VALIDACION_ANTES_DE_ENTREGAR.md` para ver los resultados comprobados y lo que sigue pendiente.
