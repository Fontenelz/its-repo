import express from 'express'
import { prisma } from '../../lib/prisma.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const bases = await prisma.base.findMany({
      include: { programa: true },
      orderBy: { nome: 'asc' }
    })
    res.json(bases)
  } catch (error) {
    console.error('Error fetching bases:', error)
    res.status(500).json({ error: 'Erro ao buscar bases' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const base = await prisma.base.findUnique({
      where: { id },
      include: { programa: true }
    })
    if (!base) {
      return res.status(404).json({ error: 'Base não encontrada' })
    }
    res.json(base)
  } catch (error) {
    console.error('Error fetching base:', error)
    res.status(500).json({ error: 'Erro ao buscar base' })
  }
})

router.post('/', async (req, res) => {
  try {
    const { nome, programaId, alinhamento } = req.body
    if (!nome || !programaId) {
      return res.status(400).json({ error: 'Nome e programa são obrigatórios' })
    }

    const base = await prisma.base.create({
      data: {
        nome,
        programaId: parseInt(programaId),
        alinhamento: alinhamento || 'left'
      },
      include: { programa: true }
    })
    res.json(base)
  } catch (error) {
    console.error('Error creating base:', error)
    res.status(500).json({ error: 'Erro ao criar base' })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const { nome, programaId, alinhamento } = req.body

    const base = await prisma.base.update({
      where: { id },
      data: {
        nome,
        programaId: programaId ? parseInt(programaId) : undefined,
        alinhamento
      },
      include: { programa: true }
    })
    res.json(base)
  } catch (error) {
    console.error('Error updating base:', error)
    res.status(500).json({ error: 'Erro ao atualizar base' })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    await prisma.base.delete({ where: { id } })
    res.json({ success: true })
  } catch (error) {
    console.error('Error deleting base:', error)
    res.status(500).json({ error: 'Erro ao deletar base' })
  }
})

export default router

