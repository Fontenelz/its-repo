import express from 'express'
import { prisma } from '../../lib/prisma.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const pracas = await prisma.praca.findMany({
      include: {
        cidade: {
          include: {
            estado: true
          }
        }
      },
      orderBy: { praca: 'asc' }
    })
    res.json(pracas)
  } catch (error) {
    console.error('Error fetching pracas:', error)
    res.status(500).json({ error: 'Erro ao buscar praças' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const praca = await prisma.praca.findUnique({
      where: { id },
      include: {
        cidade: {
          include: { estado: true }
        }
      }
    })
    if (!praca) {
      return res.status(404).json({ error: 'Praça não encontrada' })
    }
    res.json(praca)
  } catch (error) {
    console.error('Error fetching praca:', error)
    res.status(500).json({ error: 'Erro ao buscar praça' })
  }
})

router.post('/', async (req, res) => {
  try {
    const { praca, cidadeId, status } = req.body
    if (!praca || !cidadeId) {
      return res.status(400).json({ error: 'Praça e cidade são obrigatórios' })
    }

    const novaPraca = await prisma.praca.create({
      data: {
        praca,
        cidadeId: parseInt(cidadeId),
        status: status || 1
      },
      include: {
        cidade: {
          include: { estado: true }
        }
      }
    })
    res.json(novaPraca)
  } catch (error) {
    console.error('Error creating praca:', error)
    res.status(500).json({ error: 'Erro ao criar praça' })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const { praca, cidadeId, status } = req.body

    const pracaAtualizada = await prisma.praca.update({
      where: { id },
      data: {
        praca,
        cidadeId: cidadeId ? parseInt(cidadeId) : undefined,
        status
      },
      include: {
        cidade: {
          include: { estado: true }
        }
      }
    })
    res.json(pracaAtualizada)
  } catch (error) {
    console.error('Error updating praca:', error)
    res.status(500).json({ error: 'Erro ao atualizar praça' })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    await prisma.praca.delete({ where: { id } })
    res.json({ success: true })
  } catch (error) {
    console.error('Error deleting praca:', error)
    res.status(500).json({ error: 'Erro ao deletar praça' })
  }
})

export default router

