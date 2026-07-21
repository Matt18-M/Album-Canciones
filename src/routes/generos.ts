import { Router } from "express";

import {
    obtenerGeneros,
    crearGenero,
    obtenerGeneroPorId,
    actualizarGenero,
    eliminarGenero
} from "../controllers/generoController.js";

const router = Router();

router.get("/", obtenerGeneros);

router.get("/:id", obtenerGeneroPorId);

router.post("/", crearGenero);

router.put("/:id", actualizarGenero);

router.delete("/:id", eliminarGenero);

export default router;