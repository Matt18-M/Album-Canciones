import express from 'express';

import albumesRoutes from './routes/albumes.js';
import cancionesRoutes from './routes/canciones.js';

const app = express();

const PORT = 3001;

app.use(express.json());

app.use('/albumes', albumesRoutes);
app.use('/canciones', cancionesRoutes);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto: ${PORT}`);
});