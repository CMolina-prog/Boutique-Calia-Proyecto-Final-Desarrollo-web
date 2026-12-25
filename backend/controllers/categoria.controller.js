import Categoria from '../models/categoria.model.js';
import Producto from '../models/producto.model.js';

// Listar categorías
export async function listarCategorias(req, res, next) {
    try {
        const categorias = await Categoria.find().sort({ nombre: 1 });
        res.status(200).json(categorias);
    } catch (error) {
        next(error);
    }
}

// Consultar una categoría por ID
export async function obtenerCategoria(req, res, next) {
    try {
        const categoria = await Categoria.findById(req.params.id);

        if (!categoria) {
            return res.status(404).json({
                mensaje: 'Categoría no encontrada'
            });
        }

        res.status(200).json(categoria);
    } catch (error) {
        next(error);
    }
}

// Crear una categoría
export async function crearCategoria(req, res, next) {
    try {
        const categoria = await Categoria.create(req.body);
        res.status(201).json(categoria);
    } catch (error) {
        next(error);
    }
}

// Actualizar una categoría
export async function actualizarCategoria(req, res, next) {
    try {
        const categoria = await Categoria.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!categoria) {
            return res.status(404).json({
                mensaje: 'Categoría no encontrada'
            });
        }

        res.status(200).json(categoria);
    } catch (error) {
        next(error);
    }
}

// Eliminar una categoría
export async function eliminarCategoria(req, res, next) {
    try {
        const tieneProductos = await Producto.exists({
            categoriaId: req.params.id
        });

        if (tieneProductos) {
            return res.status(400).json({
                mensaje: 'No se puede eliminar una categoría con productos asociados'
            });
        }

        const categoria = await Categoria.findByIdAndDelete(req.params.id);

        if (!categoria) {
            return res.status(404).json({
                mensaje: 'Categoría no encontrada'
            });
        }

        res.status(204).send();
    } catch (error) {
        next(error);
    }
}