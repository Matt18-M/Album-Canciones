import {Router} from 'express';

import {
    obtenerAlbumes,
    crearAlbum,
    obtenerAlbumPorId,
    actualizarAlbum,
    eliminarAlbum
} from '../controllers/albumController.js';

const router = Router();

router.get('/', obtenerAlbumes);
router.post('/', crearAlbum);
router.get('/:id', obtenerAlbumPorId);
router.put('/:id', actualizarAlbum);
router.delete('/:id', eliminarAlbum);

export default router;