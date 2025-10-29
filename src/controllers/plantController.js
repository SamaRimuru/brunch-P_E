// src/controllers/PlantController.js
import { createPlant, getAllPlants, getPlantById, updatePlant, inactivatePlant } from '../models/Plant.js';

export const createPlantController = async (req, res) => {
    try {
        const plant = await createPlant(req.body);
        res.status(201).json(plant);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erro ao criar planta', error: err.message });
    }
};

export const getAllPlantsController = async (req, res) => {
    try {
        const plants = await getAllPlants();
        res.json(plants);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const getPlantByIdController = async (req, res) => {
    try {
        const plant = await getPlantById(req.params.id);
        if (!plant) return res.status(404).json({ message: 'Planta não encontrada' });
        res.json(plant);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const updatePlantController = async (req, res) => {
    try {
        const updated = await updatePlant(req.params.id, req.body);
        if (!updated) return res.status(404).json({ message: 'Planta não encontrada' });
        res.json({ message: 'Planta atualizada com sucesso' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const inactivatePlantController = async (req, res) => {
    try {
        const success = await inactivatePlant(req.params.id);
        if (!success) return res.status(404).json({ message: 'Planta não encontrada' });
        res.json({ message: 'Planta inativada com sucesso' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
