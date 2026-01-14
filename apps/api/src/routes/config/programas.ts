import express from 'express'
import { prisma } from '../../lib/prisma.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const programas = await prisma.programa.findMany({
      include: {
        praca: true
      },
      orderBy: { nome: 'asc' }
    })
    res.json(programas)
  } catch (error) {
    console.error('Error fetching programas:', error)
    res.status(500).json({ error: 'Erro ao buscar programas' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const programa = await prisma.programa.findUnique({
      where: { id },
      include: {
        praca: true
      }
    })
    if (!programa) {
      return res.status(404).json({ error: 'Programa não encontrado' })
    }
    res.json(programa)
  } catch (error) {
    console.error('Error fetching programa:', error)
    res.status(500).json({ error: 'Erro ao buscar programa' })
  }
})

router.post('/', async (req, res) => {
  try {
    const { nome, nomeAbreviado, status, pracaId } = req.body
    if (!nome || !pracaId) {
      return res.status(400).json({ error: 'Nome e praça são obrigatórios' })
    }

    const programa = await prisma.programa.create({
      data: {
        nome,
        nomeAbreviado,
        status: status || 1,
        pracaId: parseInt(pracaId)
      },
      include: {
        praca: true
      }
    })
    res.json(programa)
  } catch (error) {
    console.error('Error creating programa:', error)
    res.status(500).json({ error: 'Erro ao criar programa' })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const { nome, nomeAbreviado, status, pracaId } = req.body

    const programa = await prisma.programa.update({
      where: { id },
      data: {
        nome,
        nomeAbreviado,
        status,
        pracaId: pracaId ? parseInt(pracaId) : undefined
      },
      include: {
        praca: true
      }
    })
    res.json(programa)
  } catch (error) {
    console.error('Error updating programa:', error)
    res.status(500).json({ error: 'Erro ao atualizar programa' })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    await prisma.programa.delete({ where: { id } })
    res.json({ success: true })
  } catch (error) {
    console.error('Error deleting programa:', error)
    res.status(500).json({ error: 'Erro ao deletar programa' })
  }
})

export default router

