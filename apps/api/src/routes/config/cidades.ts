import express from 'express'
import { prisma } from '../../lib/prisma.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const cidades = await prisma.cidade.findMany({
      include: { estado: true },
      orderBy: { nome: 'asc' }
    })
    res.json(cidades)
  } catch (error) {
    console.error('Error fetching cidades:', error)
    res.status(500).json({ error: 'Erro ao buscar cidades' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const cidade = await prisma.cidade.findUnique({
      where: { id },
      include: { estado: true }
    })
    if (!cidade) {
      return res.status(404).json({ error: 'Cidade não encontrada' })
    }
    res.json(cidade)
  } catch (error) {
    console.error('Error fetching cidade:', error)
    res.status(500).json({ error: 'Erro ao buscar cidade' })
  }
})

router.post('/', async (req, res) => {
  try {
    const { nome, estadoId } = req.body
    if (!nome || !estadoId) {
      return res.status(400).json({ error: 'Nome e estado são obrigatórios' })
    }

    const cidade = await prisma.cidade.create({
      data: { nome, estadoId: parseInt(estadoId) },
      include: { estado: true }
    })
    res.json(cidade)
  } catch (error) {
    console.error('Error creating cidade:', error)
    res.status(500).json({ error: 'Erro ao criar cidade' })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const { nome, estadoId } = req.body

    const cidade = await prisma.cidade.update({
      where: { id },
      data: {
        nome,
        estadoId: estadoId ? parseInt(estadoId) : undefined
      },
      include: { estado: true }
    })
    res.json(cidade)
  } catch (error) {
    console.error('Error updating cidade:', error)
    res.status(500).json({ error: 'Erro ao atualizar cidade' })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    await prisma.cidade.delete({ where: { id } })
    res.json({ success: true })
  } catch (error) {
    console.error('Error deleting cidade:', error)
    res.status(500).json({ error: 'Erro ao deletar cidade' })
  }
})

export default router

