import express from 'express'
import bcrypt from 'bcryptjs'
import { prisma } from '../../lib/prisma.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const usuarios = await prisma.user.findMany({
      include: {
        profile: {
          select: { id: true, name: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
    res.json(usuarios)
  } catch (error) {
    console.error('Error fetching usuarios:', error)
    res.status(500).json({ error: 'Erro ao buscar usuários' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const usuario = await prisma.user.findUnique({
      where: { id },
      include: {
        profile: {
          select: { id: true, name: true }
        }
      }
    })
    if (!usuario) {
      return res.status(404).json({ error: 'Usuário não encontrado' })
    }
    res.json(usuario)
  } catch (error) {
    console.error('Error fetching usuario:', error)
    res.status(500).json({ error: 'Erro ao buscar usuário' })
  }
})

router.post('/', async (req, res) => {
  try {
    const { name, email, password, profileId } = req.body

    if (!name || !email || !password || !profileId) {
      return res.status(400).json({ error: 'Campos obrigatórios faltando' })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const usuario = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        profileId: parseInt(profileId)
      },
      include: {
        profile: {
          select: { id: true, name: true }
        }
      }
    })

    res.json(usuario)
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Email já cadastrado' })
    }
    console.error('Error creating usuario:', error)
    res.status(500).json({ error: 'Erro ao criar usuário' })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    const { name, email, password, profileId } = req.body

    const data: any = {}
    if (name) data.name = name
    if (email) data.email = email
    if (password) data.password = await bcrypt.hash(password, 10)
    if (profileId) data.profileId = parseInt(profileId)

    const usuario = await prisma.user.update({
      where: { id },
      data,
      include: {
        profile: {
          select: { id: true, name: true }
        }
      }
    })
    res.json(usuario)
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Email já cadastrado' })
    }
    console.error('Error updating usuario:', error)
    res.status(500).json({ error: 'Erro ao atualizar usuário' })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    await prisma.user.delete({ where: { id } })
    res.json({ success: true })
  } catch (error) {
    console.error('Error deleting usuario:', error)
    res.status(500).json({ error: 'Erro ao deletar usuário' })
  }
})

export default router

