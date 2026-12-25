import { Router } from 'express';

import {
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto,
    resumenInventario
} from '../controllers/producto.controller.js';

const router = Router();

router.get('/', listarProductos);
router.get('/resumen', resumenInventario);
router.get('/:id', obtenerProducto);
router.post('/', crearProducto);
router.put('/:id', actualizarProducto);
router.delete('/:id', eliminarProducto);

export default router;