import express from 'express'
import { prisma } from '../../lib/prisma.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const estados = await prisma.estado.findMany({
      orderBy: { nome: 'asc' }
    })
    res.json(estados)
  } catch (error) {
    console.error('Error fetching estados:', error)
    res.status(500).json({ error: 'Erro ao buscar estados' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const estado = await prisma.estado.findUnique({
      where: { id },
      include: { cidades: true }
    })
    if (!estado) {
      return res.status(404).json({ error: 'Estado não encontrado' })
    }
    res.json(estado)
  } catch (error) {
    console.error('Error fetching estado:', error)
    res.status(500).json({ error: 'Erro ao buscar estado' })
  }
})

export default router

