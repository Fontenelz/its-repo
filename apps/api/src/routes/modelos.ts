import express from 'express'
import { authenticateToken } from '../middleware/auth.js'
import { prisma } from '../lib/prisma.js'

const router = express.Router()

// GET /api/modelos/disponiveis - Lista modelos disponíveis (requer autenticação)
router.get('/disponiveis', authenticateToken, async (req, res) => {
  try {
    const modelos = await prisma.modelo.findMany({
      include: {
        menu: {
          select: {
            id: true,
            nome: true,
            slug: true,
          },
        },
      },
      orderBy: {
        menuId: 'asc',
      },
    })
    res.json(modelos)
  } catch (error) {
    console.error('Error fetching modelos disponiveis:', error)
    res.status(500).json({ error: 'Erro ao buscar modelos disponíveis' })
  }
})

export default router

