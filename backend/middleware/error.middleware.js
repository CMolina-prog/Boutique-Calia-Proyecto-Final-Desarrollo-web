export function manejarErrores(err, req, res, next) {

    if (err.name === 'ValidationError') {
        const mensajes = Object.values(err.errors)
            .map(error => error.message);

        return res.status(400).json({
            mensaje: mensajes.join('. ')
        });
    }

    if (err.name === 'CastError') {
        return res.status(400).json({
            mensaje: 'Identificador o dato inválido'
        });
    }

    if (err.code === 11000) {
        return res.status(400).json({
            mensaje: 'El registro ya existe'
        });
    }

    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            mensaje: 'Formato de datos inválido'
        });
    }

    console.error(err.message);

    return res.status(500).json({
        mensaje: 'Error interno del servidor'
    });
}