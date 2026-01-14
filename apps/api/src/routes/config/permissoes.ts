import express from 'express'
import { prisma } from '../../lib/prisma.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const permissoes = await prisma.permission.findMany({ orderBy: { name: 'asc' } })
    res.json(permissoes)
  } catch (error) {
    console.error('Error fetching permissoes:', error)
    res.status(500).json({ error: 'Erro ao buscar permissões' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const permissao = await prisma.permission.findUnique({
      where: { id }
    })
    if (!permissao) {
      return res.status(404).json({ error: 'Permissão não encontrada' })
    }
    res.json(permissao)
  } catch (error) {
    console.error('Error fetching permissao:', error)
    res.status(500).json({ error: 'Erro ao buscar permissão' })
  }
})

router.post('/', async (req, res) => {
  try {
    const { name } = req.body
    if (!name) {
      return res.status(400).json({ error: 'Nome é obrigatório' })
    }

    const permissao = await prisma.permission.create({
      data: { name }
    })
    res.json(permissao)
  } catch (error) {
    console.error('Error creating permissao:', error)
    res.status(500).json({ error: 'Erro ao criar permissão' })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const { name } = req.body

    const permissao = await prisma.permission.update({
      where: { id },
      data: { name }
    })
    res.json(permissao)
  } catch (error) {
    console.error('Error updating permissao:', error)
    res.status(500).json({ error: 'Erro ao atualizar permissão' })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    await prisma.permission.delete({ where: { id } })
    res.json({ success: true })
  } catch (error) {
    console.error('Error deleting permissao:', error)
    res.status(500).json({ error: 'Erro ao deletar permissão' })
  }
})

export default router

