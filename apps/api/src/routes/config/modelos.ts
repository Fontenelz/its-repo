import express from 'express'
import { prisma } from '../../lib/prisma.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const modelos = await prisma.modelo.findMany({
      include: { menu: { select: { id: true, nome: true, slug: true } } },
      orderBy: { id: 'asc' }
    })
    res.json(modelos)
  } catch (error) {
    console.error('Error fetching modelos:', error)
    res.status(500).json({ error: 'Erro ao buscar modelos' })
  }
})


router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const modelo = await prisma.modelo.findUnique({
      where: { id },
      include: { menu: { select: { id: true, nome: true, slug: true } } }
    })
    if (!modelo) {
      return res.status(404).json({ error: 'Modelo não encontrado' })
    }
    res.json(modelo)
  } catch (error) {
    console.error('Error fetching modelo:', error)
    res.status(500).json({ error: 'Erro ao buscar modelo' })
  }
})

router.post('/', async (req, res) => {
  try {
    const { nome, slug, menuId, esquema, imagem } = req.body
    if (!menuId) {
      return res.status(400).json({ error: 'Menu é obrigatório' })
    }

    const modelo = await prisma.modelo.create({
      data: {
        nome,
        slug,
        menuId: parseInt(menuId),
        esquema,
        imagem
      },
      include: { menu: { select: { id: true, nome: true, slug: true } } }
    })
    res.json(modelo)
  } catch (error) {
    console.error('Error creating modelo:', error)
    res.status(500).json({ error: 'Erro ao criar modelo' })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const { nome, slug, menuId, esquema, imagem } = req.body

    const modelo = await prisma.modelo.update({
      where: { id },
      data: {
        nome,
        slug,
        menuId: menuId ? parseInt(menuId) : undefined,
        esquema,
        imagem
      },
      include: { menu: { select: { id: true, nome: true, slug: true } } }
    })
    res.json(modelo)
  } catch (error) {
    console.error('Error updating modelo:', error)
    res.status(500).json({ error: 'Erro ao atualizar modelo' })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    await prisma.modelo.delete({ where: { id } })
    res.json({ success: true })
  } catch (error) {
    console.error('Error deleting modelo:', error)
    res.status(500).json({ error: 'Erro ao deletar modelo' })
  }
})

export default router
