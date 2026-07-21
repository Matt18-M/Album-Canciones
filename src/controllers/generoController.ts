import { type Request, type Response } from "express";
import prisma from "../database/prisma.js";

export const obtenerGeneros = async (req: Request, res: Response) => {
    try {
        const generos = await prisma.genero.findMany();

        res.json(generos);

    } catch (error) {
        res.status(500).json({
            error: "Error al obtener los géneros"
        });
    }
};

export const crearGenero = async (req: Request, res: Response) => {

    const { nombre } = req.body;

    if (!nombre) {
        return res.status(400).json({
            error: "El nombre es obligatorio"
        });
    }

    try {

        const genero = await prisma.genero.create({
            data: {
                nombre
            }
        });

        res.status(201).json(genero);

    } catch (error) {

        res.status(500).json({
            error: "Error al crear el género"
        });

    }

};

export const obtenerGeneroPorId = async (req: Request, res: Response) => {

    const { id } = req.params;

    try {

        const genero = await prisma.genero.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!genero) {
            return res.status(404).json({
                error: "El género no existe"
            });
        }

        res.json(genero);

    } catch (error) {

        res.status(500).json({
            error: "Error al obtener el género"
        });

    }

};

export const actualizarGenero = async (req: Request, res: Response) => {

    const { id } = req.params;
    const { nombre } = req.body;

    try {

        const genero = await prisma.genero.update({
            where: {
                id: Number(id)
            },
            data: {
                nombre
            }
        });

        res.json(genero);

    } catch (error) {

        res.status(404).json({
            error: "El género no existe"
        });

    }

};

export const eliminarGenero = async (req: Request, res: Response) => {

    const { id } = req.params;

    try {

        await prisma.genero.delete({
            where: {
                id: Number(id)
            }
        });

        res.json({
            exito: "Género eliminado correctamente"
        });

    } catch (error) {

        res.status(404).json({
            error: "El género no existe"
        });

    }

};