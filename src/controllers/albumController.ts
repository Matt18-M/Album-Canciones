import { type Request, type Response } from 'express';
import prisma from '../database/prisma.js';

export const obtenerAlbumes = async (req: Request, res: Response) => {
    try {

        const albumes = await prisma.album.findMany({
            include: {
                canciones: true,
                genero: true
            }
        });

        res.json(albumes);

    } catch (error) {

        res.status(500).json({
            error: 'Error al obtener álbumes'
        });

    }
};

export const crearAlbum = async (req: Request, res: Response) => {

    const { titulo, artista, anio, idGenero } = req.body;

    if (!titulo || !artista || !anio || !idGenero) {

        return res.status(400).json({
            error: 'Todos los campos son obligatorios'
        });

    }

    try {

        const nuevoAlbum = await prisma.album.create({
            data: {
                titulo,
                artista,
                anio: Number(anio),
                idGenero: Number(idGenero)
            }
        });

        res.status(201).json(nuevoAlbum);

    } catch (error) {

        res.status(500).json({
            error: 'Error al crear álbum'
        });

    }

};

export const obtenerAlbumPorId = async (req: Request, res: Response) => {

    const { id } = req.params;

    try {

        const album = await prisma.album.findUnique({
            where: {
                id: Number(id)
            },
            include: {
                canciones: true,
                genero: true
            }
        });

        if (!album) {

            return res.status(404).json({
                error: 'Álbum no encontrado'
            });

        }

        res.json(album);

    } catch (error) {

        res.status(500).json({
            error: 'Error al obtener álbum'
        });

    }

};

export const actualizarAlbum = async (req: Request, res: Response) => {

    const { id } = req.params;
    const { titulo, artista, anio, idGenero } = req.body;

    try {

        const albumActualizado = await prisma.album.update({
            where: {
                id: Number(id)
            },
            data: {
                titulo,
                artista,
                anio: Number(anio),
                idGenero: Number(idGenero)
            }
        });

        res.json(albumActualizado);

    } catch (error) {

        res.status(404).json({
            error: 'Álbum no encontrado'
        });

    }

};

export const eliminarAlbum = async (req: Request, res: Response) => {

    const { id } = req.params;

    try {

        await prisma.album.delete({
            where: {
                id: Number(id)
            }
        });

        res.json({
            exito: 'Álbum eliminado correctamente'
        });

    } catch (error) {

        res.status(404).json({
            error: 'Álbum no encontrado'
        });

    }

};