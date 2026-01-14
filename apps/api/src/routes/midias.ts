import express from 'express'
import { authenticateToken, AuthRequest } from '../middleware/auth.js'
import { readdir, stat } from 'fs/promises'
import { join } from 'path'

const router = express.Router()

// Todas as rotas de mídias requerem autenticação
router.use(authenticateToken)

// POST /api/midias - Lista mídias disponíveis
router.post('/', async (req: AuthRequest, res) => {
  try {
    const { tipo, programa_id } = req.body

    if (!tipo || !programa_id) {
      return res.status(400).json({ error: 'tipo e programa_id são obrigatórios' })
    }

    const tiposValidos = ['vinhetas', 'bases', 'tempo', 'programa']
    if (!tiposValidos.includes(tipo)) {
      return res.status(400).json({ error: `Tipo inválido. Use: ${tiposValidos.join(', ')}` })
    }

    const basePath = process.env.UPLOAD_PATH || './public/assets/uploads'
    let mediaPath = ''

    switch (tipo) {
      case 'vinhetas':
        mediaPath = join(basePath, 'vinhetas', programa_id.toString())
        break
      case 'bases':
        mediaPath = join(basePath, 'bases', programa_id.toString())
        break
      case 'tempo':
        mediaPath = join(basePath, 'tempo')
        break
      case 'programa':
        mediaPath = join(basePath, 'programa', programa_id.toString())
        break
    }

    try {
      const files = await readdir(mediaPath)
      const fileStats = await Promise.all(
        files.map(async (file) => {
          const filePath = join(mediaPath, file)
          const stats = await stat(filePath)
          return {
            nome: file,
            tamanho: stats.size,
            modificado: stats.mtime,
            url: `${process.env.APP_URL}/assets/uploads/${tipo === 'vinhetas' ? 'vinhetas' : tipo === 'bases' ? 'bases' : tipo === 'tempo' ? 'tempo' : 'programa'}/${tipo === 'tempo' ? '' : programa_id + '/'}${file}`
          }
        })
      )

      res.json({
        tipo,
        programa_id,
        midias: fileStats
      })
    } catch (error) {
      // Se o diretório não existir, retornar array vazio
      res.json({
        tipo,
        programa_id,
        midias: []
      })
    }
  } catch (error) {
    console.error('Error listing medias:', error)
    res.status(500).json({ error: 'Erro ao listar mídias' })
  }
})

export default router

