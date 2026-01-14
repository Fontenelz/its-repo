import express from 'express'
import { authenticateToken, AuthRequest } from '../../middleware/auth.js'
import { prisma } from '../../lib/prisma.js'

const router = express.Router()

// GET /api/tela - Tela ativa (pública)
router.get('/', async (req, res) => {
  try {
    const tela = await prisma.tela.findFirst({
      where: { ativa: 1 },
      include: {
        programa: {
          select: {
            id: true,
            nome: true,
            nomeAbreviado: true
          }
        }
      }
    })

    if (!tela) {
      return res.status(404).json({ error: 'Nenhuma tela ativa encontrada' })
    }

    // Buscar menus com modelos
    const menus = await prisma.menu.findMany({
      where: {
        telaModelos: {
          some: {
            telaId: tela.id,
            ativo: 1
          }
        }
      },
      include: {
        telaModelos: {
          where: {
            telaId: tela.id,
            ativo: 1
          },
          select: {
            id: true,
            menuId: true,
            dados: true
          }
        }
      }
    })

    const processedMenus = menus.map(menu => {
      const midiaUrl = `${process.env.APP_URL}/assets/uploads/vinhetas/${tela.programaId}/${menu.slug}.webm`
      
      const modelos = menu.telaModelos.map(modelo => {
        const dados = JSON.parse(modelo.dados || '{}')
        dados.id = modelo.id
        dados.form = dados.form || {}
        
        if (dados.form.base) {
          dados.form.base_name = dados.form.base
          dados.form.base = `${process.env.APP_URL}/assets/uploads/bases/${tela.programaId}/${dados.form.base}.webm`
        }

        if (['previsao-tempo-cidade-dias', 'previsao-tempo-cidade', 'previsao-tempo-dia-cidades'].includes(dados.modelo)) {
          if (dados.form.itens) {
            dados.form.itens = dados.form.itens.map((item: any) => ({
              ...item,
              midia: `${process.env.APP_URL}/assets/uploads/tempo/${item.icone}.webm`
            }))
          }
        }

        if (dados.modelo === 'previsao-tempo-mapa') {
          if (dados.form.itens) {
            dados.form.itens = dados.form.itens.map((item: any) => ({
              ...item,
              midia: `${process.env.APP_URL}/assets/uploads/tempo/outline/${item.icone}.webm`
            }))
          }
        }

        if (['internet-g1', 'internet-ge'].includes(dados.modelo)) {
          if (dados.form.base) {
            dados.form.base = dados.form.base.replace('.webm', '.png')
          }
          if (dados.form.itens) {
            dados.form.itens = dados.form.itens.map((item: string) => 
              item.startsWith('http') ? item : `${process.env.APP_URL}/${item}`
            )
          }
        }

        if (dados.modelo === 'i-frame') {
          if (dados.form.itens) {
            dados.form.itens = dados.form.itens.map((item: string) => 
              `${process.env.APP_URL}/url?go=${item}`
            )
          }
        }

        if (dados.modelo === 'social-lista') {
          const coluna1: any[] = []
          const coluna2: any[] = []
          
          dados.modelo = 'social-lista-2'
          const itens = [...(dados.form.itens || [])].reverse()
          
          itens.forEach((item: any, index: number) => {
            if (index % 2 === 0) {
              coluna1.push(item)
            } else {
              coluna2.push(item)
            }
          })
          
          dados.form.itens = [coluna1, coluna2]
        }

        return {
          id: modelo.id,
          menu_id: modelo.menuId,
          dados
        }
      })

      return {
        id: menu.id,
        slug: menu.slug,
        midia: midiaUrl,
        modelos
      }
    })

    const programaMidia = {
      poster: `${process.env.APP_URL}/assets/uploads/programa/${tela.programaId}/programa.png`,
      video: null
    }

    res.json({
      programa: {
        ...tela.programa,
        midia: programaMidia
      },
      itens: processedMenus
    })
  } catch (error) {
    console.error('Error fetching active tela:', error)
    res.status(500).json({ error: 'Erro ao buscar tela ativa' })
  }
})

// GET /api/tela/preview - Tela preview (pública)
router.get('/preview', async (req, res) => {
  try {
    const tela = await prisma.tela.findFirst({
      where: { preview: 1 },
      include: {
        programa: {
          select: {
            id: true,
            nome: true,
            nomeAbreviado: true
          }
        }
      }
    })

    if (!tela) {
      return res.status(404).json({ error: 'Nenhuma tela preview encontrada' })
    }

    const menus = await prisma.menu.findMany({
      where: {
        telaModelos: {
          some: {
            telaId: tela.id,
            ativo: 1
          }
        }
      },
      include: {
        telaModelos: {
          where: {
            telaId: tela.id,
            ativo: 1
          },
          select: {
            id: true,
            menuId: true,
            dados: true
          }
        }
      }
    })

    const processedMenus = menus.map(menu => {
      const midiaUrl = `${process.env.APP_URL}/assets/uploads/vinhetas/${tela.programaId}/${menu.slug}.webm`
      
      const modelos = menu.telaModelos.map(modelo => {
        const dados = JSON.parse(modelo.dados || '{}')
        dados.id = modelo.id
        dados.form = dados.form || {}
        
        if (dados.form.base) {
          dados.form.base_name = dados.form.base
          dados.form.base = `${process.env.APP_URL}/assets/uploads/bases/${tela.programaId}/${dados.form.base}.webm`
        }

        if (['previsao-tempo-cidade-dias', 'previsao-tempo-cidade', 'previsao-tempo-dia-cidades'].includes(dados.modelo)) {
          if (dados.form.itens) {
            dados.form.itens = dados.form.itens.map((item: any) => ({
              ...item,
              midia: `${process.env.APP_URL}/assets/uploads/tempo/${item.icone}.webm`
            }))
          }
        }

        if (dados.modelo === 'previsao-tempo-mapa') {
          if (dados.form.itens) {
            dados.form.itens = dados.form.itens.map((item: any) => ({
              ...item,
              midia: `${process.env.APP_URL}/assets/uploads/tempo/outline/${item.icone}.webm`
            }))
          }
        }

        if (['internet-g1', 'internet-ge'].includes(dados.modelo)) {
          if (dados.form.base) {
            dados.form.base = dados.form.base.replace('.webm', '.png')
          }
          if (dados.form.itens) {
            dados.form.itens = dados.form.itens.map((item: string) => 
              item.startsWith('http') ? item : `${process.env.APP_URL}/${item}`
            )
          }
        }

        if (dados.modelo === 'i-frame') {
          if (dados.form.itens) {
            dados.form.itens = dados.form.itens.map((item: string) => 
              `${process.env.APP_URL}/url?go=${item}`
            )
          }
        }

        if (dados.modelo === 'social-lista') {
          const coluna1: any[] = []
          const coluna2: any[] = []
          
          dados.modelo = 'social-lista-2'
          const itens = [...(dados.form.itens || [])].reverse()
          
          itens.forEach((item: any, index: number) => {
            if (index % 2 === 0) {
              coluna1.push(item)
            } else {
              coluna2.push(item)
            }
          })
          
          dados.form.itens = [coluna1, coluna2]
        }

        return {
          id: modelo.id,
          menu_id: modelo.menuId,
          dados
        }
      })

      return {
        id: menu.id,
        slug: menu.slug,
        midia: midiaUrl,
        modelos
      }
    })

    const programaMidia = {
      poster: `${process.env.APP_URL}/assets/uploads/programa/${tela.programaId}/programa.png`,
      video: null
    }

    res.json({
      programa: {
        ...tela.programa,
        midia: programaMidia
      },
      itens: processedMenus
    })
  } catch (error) {
    console.error('Error fetching preview tela:', error)
    res.status(500).json({ error: 'Erro ao buscar tela preview' })
  }
})

// Rotas protegidas
router.use(authenticateToken)

// GET /api/tela/list - Lista todas as telas
router.get('/list', async (req: AuthRequest, res) => {
  try {
    const telas = await prisma.tela.findMany({
      include: {
        programa: {
          select: {
            id: true,
            nome: true,
            nomeAbreviado: true
          }
        },
        usuario: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    res.json(telas)
  } catch (error) {
    console.error('Error fetching telas:', error)
    res.status(500).json({ error: 'Erro ao buscar telas' })
  }
})

// POST /api/tela - Cria uma nova tela
router.post('/', async (req: AuthRequest, res) => {
  try {
    const { programaId, dataExibicao, ativa, preview } = req.body

    if (!programaId || !dataExibicao) {
      return res.status(400).json({ error: 'programaId e dataExibicao são obrigatórios' })
    }

    if (ativa === 1) {
      await prisma.tela.updateMany({
        where: { ativa: 1 },
        data: { ativa: 0 }
      })
    }

    const tela = await prisma.tela.create({
      data: {
        programaId: parseInt(programaId),
        userId: parseInt(req.user!.id),
        dataExibicao: new Date(dataExibicao),
        ativa: ativa || 0,
        preview: preview || 0,
      }
    })

    res.json(tela)
  } catch (error) {
    console.error('Error creating tela:', error)
    res.status(500).json({ error: 'Erro ao criar tela' })
  }
})

// GET /api/tela/:id - Busca uma tela específica
router.get('/:id', async (req: AuthRequest, res) => {
  try {
    const id = parseInt(req.params.id)
    const tela = await prisma.tela.findUnique({
      where: { id },
      include: {
        programa: true,
        usuario: true
      }
    })

    if (!tela) {
      return res.status(404).json({ error: 'Tela não encontrada' })
    }

    res.json(tela)
  } catch (error) {
    console.error('Error fetching tela:', error)
    res.status(500).json({ error: 'Erro ao buscar tela' })
  }
})

// PUT /api/tela/:id - Atualiza uma tela
router.put('/:id', async (req: AuthRequest, res) => {
  try {
    const id = parseInt(req.params.id)
    const { programaId, dataExibicao, ativa, preview } = req.body

    const tela = await prisma.tela.findUnique({
      where: { id }
    })

    if (!tela) {
      return res.status(404).json({ error: 'Tela não encontrada' })
    }

    if (ativa === 1 && tela.ativa === 0) {
      await prisma.tela.updateMany({
        where: { ativa: 1 },
        data: { ativa: 0 }
      })
    }

    const updatedTela = await prisma.tela.update({
      where: { id },
      data: {
        programaId: programaId ? parseInt(programaId) : undefined,
        dataExibicao: dataExibicao ? new Date(dataExibicao) : undefined,
        ativa: ativa !== undefined ? ativa : undefined,
        preview: preview !== undefined ? preview : undefined,
      }
    })

    res.json(updatedTela)
  } catch (error) {
    console.error('Error updating tela:', error)
    res.status(500).json({ error: 'Erro ao atualizar tela' })
  }
})

// DELETE /api/tela/:id - Deleta uma tela
router.delete('/:id', async (req: AuthRequest, res) => {
  try {
    const id = parseInt(req.params.id)

    const tela = await prisma.tela.findUnique({
      where: { id }
    })

    if (!tela) {
      return res.status(404).json({ error: 'Tela não encontrada' })
    }

    await prisma.tela.delete({
      where: { id }
    })

    res.json({ success: true })
  } catch (error) {
    console.error('Error deleting tela:', error)
    res.status(500).json({ error: 'Erro ao deletar tela' })
  }
})

// POST /api/tela/:id/ativar - Ativa uma tela
router.post('/:id/ativar', async (req: AuthRequest, res) => {
  try {
    const id = parseInt(req.params.id)

    const tela = await prisma.tela.findUnique({
      where: { id }
    })

    if (!tela) {
      return res.status(404).json({ error: 'Tela não encontrada' })
    }

    await prisma.tela.updateMany({
      where: { ativa: 1 },
      data: { ativa: 0 }
    })

    await prisma.tela.update({
      where: { id },
      data: { ativa: 1 }
    })

    res.json({ success: true })
  } catch (error) {
    console.error('Error activating tela:', error)
    res.status(500).json({ error: 'Erro ao ativar tela' })
  }
})

// POST /api/tela/:id/desativar - Desativa uma tela
router.post('/:id/desativar', async (req: AuthRequest, res) => {
  try {
    const id = parseInt(req.params.id)

    const tela = await prisma.tela.findUnique({
      where: { id }
    })

    if (!tela) {
      return res.status(404).json({ error: 'Tela não encontrada' })
    }

    await prisma.tela.update({
      where: { id },
      data: { ativa: 0 }
    })

    res.json({ success: true })
  } catch (error) {
    console.error('Error deactivating tela:', error)
    res.status(500).json({ error: 'Erro ao desativar tela' })
  }
})

// GET /api/tela/:id/modelos - Lista modelos de uma tela
router.get('/:id/modelos', async (req: AuthRequest, res) => {
  try {
    const telaId = parseInt(req.params.id)

    const telaModelos = await prisma.telaModelo.findMany({
      where: {
        telaId,
        deletedAt: null,
      },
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
        ordem: 'asc',
      },
    })

    res.json(telaModelos)
  } catch (error) {
    console.error('Error fetching tela modelos:', error)
    res.status(500).json({ error: 'Erro ao buscar modelos da tela' })
  }
})

// POST /api/tela/:id/modelos - Adiciona modelo a uma tela
router.post('/:id/modelos', async (req: AuthRequest, res) => {
  try {
    const telaId = parseInt(req.params.id)
    const { menuId, dados } = req.body

    if (!menuId) {
      return res.status(400).json({ error: 'menuId é obrigatório' })
    }

    const tela = await prisma.tela.findUnique({
      where: { id: telaId },
    })

    if (!tela) {
      return res.status(404).json({ error: 'Tela não encontrada' })
    }

    const ultimoModelo = await prisma.telaModelo.findFirst({
      where: { telaId },
      orderBy: { ordem: 'desc' },
    })

    const novaOrdem = ultimoModelo ? (ultimoModelo.ordem || 0) + 1 : 1

    const telaModelo = await prisma.telaModelo.create({
      data: {
        telaId,
        menuId: parseInt(menuId),
        ordem: novaOrdem,
        dados: dados ? JSON.stringify(dados) : null,
        ativo: 1,
      },
      include: {
        menu: {
          select: {
            id: true,
            nome: true,
            slug: true,
          },
        },
      },
    })

    res.json(telaModelo)
  } catch (error) {
    console.error('Error adding modelo to tela:', error)
    res.status(500).json({ error: 'Erro ao adicionar modelo à tela' })
  }
})

export default router

