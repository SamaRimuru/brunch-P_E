import {
  createSensor,
  getAllSensors,
  getSensorById,
  updateSensor,
  inactivateSensor,
} from '../models/Sensor.js'

// Criar
export async function create(req, res) {
  try {
    const { name, type } = req.body
    if (!name || !type)
      return res.status(400).json({ error: 'Nome e tipo são obrigatórios' })

    const sensor = await createSensor({ name, type })
    res.status(201).json(sensor)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// Listar
export async function list(req, res) {
  try {
    const sensors = await getAllSensors()
    res.json(sensors)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// Buscar por ID
export async function getById(req, res) {
  try {
    const sensor = await getSensorById(req.params.id)
    if (!sensor) return res.status(404).json({ error: 'Sensor não encontrado' })
    res.json(sensor)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// Atualizar
export async function update(req, res) {
  try {
    const updated = await updateSensor(req.params.id, req.body)
    if (!updated) return res.status(404).json({ error: 'Sensor não encontrado' })
    res.json(updated)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// Inativar
export async function inactivate(req, res) {
  try {
    const sensor = await inactivateSensor(req.params.id)
    if (!sensor) return res.status(404).json({ error: 'Sensor não encontrado' })
    res.json({ message: 'Sensor inativado com sucesso', sensor })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
