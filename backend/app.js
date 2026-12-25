import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import categoriaRoutes from './routes/categoria.routes.js';
import productoRoutes from './routes/producto.routes.js';
import { manejarErrores } from './middleware/error.middleware.js';

dotenv.config();

const app = express();

// Configuración de middleware
app.use(cors({
    origin: process.env.FRONTEND_URL
}));

app.use(express.json());

// Ruta principal
app.get('/api', (req, res) => {
    res.status(200).json({
        mensaje: 'API de Boutique Calia funcionando correctamente'
    });
});

// Rutas de la aplicación
app.use('/api/categorias', categoriaRoutes);
app.use('/api/productos', productoRoutes);

// Ruta no encontrada
app.use((req, res) => {
    res.status(404).json({
        mensaje: 'Ruta no encontrada'
    });
});

// Manejo centralizado de errores
app.use(manejarErrores);

export default app;