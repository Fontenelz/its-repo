import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { prisma } from '../lib/prisma.js'

const router = express.Router()

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'Email e senha são obrigatórios' })
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        profile: {
          include: {
            permissions: {
              include: {
                permission: true
              }
            }
          }
        }
      }
    })

    if (!user) {
      return res.status(401).json({ error: 'Credenciais inválidas' })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Credenciais inválidas' })
    }

    const token = jwt.sign(
      {
        id: user.id.toString(),
        email: user.email,
        name: user.name,
        profile: user.profile
      },
      process.env.JWT_SECRET || process.env.NEXTAUTH_SECRET || 'secret',
      { expiresIn: '7d' }
    )

    res.json({
      token,
      user: {
        id: user.id.toString(),
        email: user.email,
        name: user.name,
        profile: user.profile
      }
    })
  } catch (error) {
    console.error('Error in login:', error)
    res.status(500).json({ error: 'Erro ao fazer login' })
  }
})

router.get('/me', async (req, res) => {
  try {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]

    if (!token) {
      return res.status(401).json({ error: 'Não autenticado' })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || process.env.NEXTAUTH_SECRET || 'secret') as any

    const user = await prisma.user.findUnique({
      where: { id: parseInt(decoded.id) },
      include: {
        profile: {
          include: {
            permissions: {
              include: {
                permission: true
              }
            }
          }
        }
      }
    })

    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado' })
    }

    res.json({
      id: user.id.toString(),
      email: user.email,
      name: user.name,
      profile: user.profile
    })
  } catch (error) {
    console.error('Error in /me:', error)
    res.status(401).json({ error: 'Token inválido' })
  }
})

export default router

