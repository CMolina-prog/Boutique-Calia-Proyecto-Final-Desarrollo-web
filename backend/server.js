import mongoose from 'mongoose';
import dotenv from 'dotenv';
import app from './app.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log('MongoDB conectado correctamente');

        app.listen(PORT, () => {
            console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('Error de conexión:', error.message);
        process.exit(1);
    }
}

iniciarServidor();