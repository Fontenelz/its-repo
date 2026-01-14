import express from 'express'
import { authenticateToken, AuthRequest } from '../../middleware/auth.js'
import { prisma } from '../../lib/prisma.js'

const router = express.Router()

// Todas as rotas de social requerem autenticação
router.use(authenticateToken)

// POST /api/social/save - Salva mensagens sociais
router.post('/save', async (req: AuthRequest, res) => {
  try {
    const { id, messages } = req.body

    if (!id || !messages) {
      return res.status(400).json({ error: 'ID e mensagens são obrigatórios' })
    }

    const modelo = await prisma.telaModelo.findUnique({
      where: { id: parseInt(id) }
    })

    if (!modelo) {
      return res.status(404).json({ error: 'Modelo não encontrado' })
    }

    const dados = JSON.parse(modelo.dados || '{}')
    
    const novosDados = {
      modelo: dados.modelo,
      form: {
        itens: Array.isArray(messages) ? messages : [],
        base: dados.form?.base || ''
      }
    }

    await prisma.telaModelo.update({
      where: { id: parseInt(id) },
      data: {
        dados: JSON.stringify(novosDados)
      }
    })

    res.json({ success: true })
  } catch (error) {
    console.error('Error saving social messages:', error)
    res.status(500).json({ error: 'Erro ao salvar mensagens' })
  }
})

// POST /api/social/delete - Deleta mensagens sociais
router.post('/delete', async (req: AuthRequest, res) => {
  try {
    const { id } = req.body

    if (!id) {
      return res.status(400).json({ error: 'ID é obrigatório' })
    }

    const modelo = await prisma.telaModelo.findUnique({
      where: { id: parseInt(id) }
    })

    if (!modelo) {
      return res.status(404).json({ error: 'Modelo não encontrado' })
    }

    const dados = JSON.parse(modelo.dados || '{}')
    
    const novosDados = {
      modelo: dados.modelo,
      form: {
        itens: [],
        base: dados.form?.base || ''
      }
    }

    await prisma.telaModelo.update({
      where: { id: parseInt(id) },
      data: {
        dados: JSON.stringify(novosDados)
      }
    })

    res.json({ success: true })
  } catch (error) {
    console.error('Error deleting social messages:', error)
    res.status(500).json({ error: 'Erro ao deletar mensagens' })
  }
})

export default router

