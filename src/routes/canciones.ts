import { Router } from 'express';

import {
    obtenerCanciones,
    crearCancion,
    obtenerCancionPorId,
    actualizarCancion,
    eliminarCancion
} from '../controllers/cancionController.js';

const router = Router();

router.get('/', obtenerCanciones);
router.post('/', crearCancion);
router.get('/:id', obtenerCancionPorId);
router.put('/:id', actualizarCancion);
router.delete('/:id', eliminarCancion);

export default router;