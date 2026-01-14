import express from 'express'
import { prisma } from '../../lib/prisma.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const menus = await prisma.menu.findMany({
      orderBy: { nome: 'asc' }
    })
    res.json(menus)
  } catch (error) {
    console.error('Error fetching menus:', error)
    res.status(500).json({ error: 'Erro ao buscar menus' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const menu = await prisma.menu.findUnique({
      where: { id }
    })
    if (!menu) {
      return res.status(404).json({ error: 'Menu não encontrado' })
    }
    res.json(menu)
  } catch (error) {
    console.error('Error fetching menu:', error)
    res.status(500).json({ error: 'Erro ao buscar menu' })
  }
})

export default router

