import Producto from '../models/producto.model.js';
import Categoria from '../models/categoria.model.js';

// Listar productos y filtrar por categoría
export async function listarProductos(req, res, next) {
    try {
        const filtro = {};

        if (req.query.categoria) {
            filtro.categoriaId = req.query.categoria;
        }

        const productos = await Producto.find(filtro)
            .sort({ nombre: 1 });

        res.status(200).json(productos);
    } catch (error) {
        next(error);
    }
}

// Consultar un producto por ID
export async function obtenerProducto(req, res, next) {
    try {
        const producto = await Producto.findById(req.params.id);

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.status(200).json(producto);
    } catch (error) {
        next(error);
    }
}

// Crear un producto
export async function crearProducto(req, res, next) {
    try {
        const categoria = await Categoria.findById(req.body.categoriaId);

        if (!categoria) {
            return res.status(400).json({
                mensaje: 'La categoría seleccionada no existe'
            });
        }

        const producto = await Producto.create(req.body);
        res.status(201).json(producto);
    } catch (error) {
        next(error);
    }
}

// Actualizar un producto
export async function actualizarProducto(req, res, next) {
    try {
        if (req.body.categoriaId !== undefined) {
            const categoria = await Categoria.findById(req.body.categoriaId);

            if (!categoria) {
                return res.status(400).json({
                    mensaje: 'La categoría seleccionada no existe'
                });
            }
        }

        const producto = await Producto.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.status(200).json(producto);
    } catch (error) {
        next(error);
    }
}

// Eliminar un producto
export async function eliminarProducto(req, res, next) {
    try {
        const producto = await Producto.findByIdAndDelete(req.params.id);

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.status(204).send();
    } catch (error) {
        next(error);
    }
}

// Resumen del inventario
export async function resumenInventario(req, res, next) {
    try {
        const resumen = await Producto.aggregate([
            {
                $group: {
                    _id: null,
                    totalProductos: { $sum: 1 },
                    totalUnidades: { $sum: '$stock' },
                    valorInventario: {
                        $sum: {
                            $multiply: ['$precioBase', '$stock']
                        }
                    },
                    stockBajo: {
                        $sum: {
                            $cond: [
                                { $lte: ['$stock', 5] },
                                1,
                                0
                            ]
                        }
                    }
                }
            },
            {
                $project: { _id: 0 }
            }
        ]);

        res.status(200).json(resumen[0] || {
            totalProductos: 0,
            totalUnidades: 0,
            valorInventario: 0,
            stockBajo: 0
        });
    } catch (error) {
        next(error);
    }
}