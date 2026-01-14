import express from 'express'
import { prisma } from '../../lib/prisma.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const perfis = await prisma.profile.findMany({ orderBy: { name: 'asc' } })
    res.json(perfis)
  } catch (error) {
    console.error('Error fetching perfis:', error)
    res.status(500).json({ error: 'Erro ao buscar perfis' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const perfil = await prisma.profile.findUnique({
      where: { id },
      include: {
        permissions: {
          include: {
            permission: true
          }
        }
      }
    })
    if (!perfil) {
      return res.status(404).json({ error: 'Perfil não encontrado' })
    }
    res.json(perfil)
  } catch (error) {
    console.error('Error fetching perfil:', error)
    res.status(500).json({ error: 'Erro ao buscar perfil' })
  }
})

router.post('/', async (req, res) => {
  try {
    const { name } = req.body
    if (!name) return res.status(400).json({ error: 'Nome é obrigatório' })

    const perfil = await prisma.profile.create({ data: { name } })
    res.json(perfil)
  } catch (error) {
    console.error('Error creating perfil:', error)
    res.status(500).json({ error: 'Erro ao criar perfil' })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const { name } = req.body

    const perfil = await prisma.profile.update({
      where: { id },
      data: { name }
    })
    res.json(perfil)
  } catch (error) {
    console.error('Error updating perfil:', error)
    res.status(500).json({ error: 'Erro ao atualizar perfil' })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    await prisma.profile.delete({ where: { id } })
    res.json({ success: true })
  } catch (error) {
    console.error('Error deleting perfil:', error)
    res.status(500).json({ error: 'Erro ao deletar perfil' })
  }
})

export default router

