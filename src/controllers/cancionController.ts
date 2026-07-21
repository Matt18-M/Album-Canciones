import { type Request, type Response } from 'express';
import prisma from '../database/prisma.js';

export const obtenerCanciones = async (req: Request, res: Response) => {

    try {

        const canciones = await prisma.cancion.findMany({
            include: {
                album: true
            }
        });

        res.json(canciones);

    } catch (error) {

        res.status(500).json({
            error: 'Error al obtener canciones'
        });

    }

};

export const crearCancion = async (req: Request, res: Response) => {

    const { titulo, duracion, albumId } = req.body;

    if (!titulo || !duracion || !albumId) {

        return res.status(400).json({
            error: 'Todos los campos son obligatorios'
        });

    }

    if (duracion < 30 || duracion > 600) {
        return res.status(400).json({
            error: "La duracion de la cancion debe estar entre los 30 y 600 segundos"
        });

    }

    try {

        const albumExiste = await prisma.album.findUnique({
            where: {
                id: Number(albumId)
            }
        });

        if (!albumExiste) {

            return res.status(404).json({
                error: 'El álbum indicado no existe'
            });

        }

        const nuevaCancion = await prisma.cancion.create({
            data: {
                titulo,
                duracion: Number(duracion),
                albumId: Number(albumId)
            }
        });

        res.status(201).json(nuevaCancion);

    } catch (error) {

        res.status(500).json({
            error: 'Error al crear canción'
        });

    }

};

export const obtenerCancionPorId = async (req: Request, res: Response) => {

    const { id } = req.params;

    try {

        const cancion = await prisma.cancion.findUnique({
            where: {
                id: Number(id)
            },
            include: {
                album: true
            }
        });

        if (!cancion) {

            return res.status(404).json({
                error: 'Canción no encontrada'
            });

        }

        res.json(cancion);

    } catch (error) {

        res.status(500).json({
            error: 'Error al obtener canción'
        });

    }

};

export const actualizarCancion = async (req: Request, res: Response) => {

    const { id } = req.params;
    const { titulo, duracion, albumId } = req.body;

    try {

        const cancionActualizada = await prisma.cancion.update({
            where: {
                id: Number(id)
            },
            data: {
                titulo,
                duracion: Number(duracion),
                albumId: Number(albumId)
            }
        });

        res.json(cancionActualizada);

    } catch (error) {

        res.status(404).json({
            error: 'Canción no encontrada'
        });

    }

};

export const eliminarCancion = async (req: Request, res: Response) => {

    const { id } = req.params;

    try {

        await prisma.cancion.delete({
            where: {
                id: Number(id)
            }
        });

        res.json({
            exito: 'Canción eliminada correctamente'
        });

    } catch (error) {

        res.status(404).json({
            error: 'Canción no encontrada'
        });

    }

};