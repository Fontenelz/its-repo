'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { ModelImage } from '@/components/ui/model-image'
import { Plus, Loader2 } from 'lucide-react'
import { AdicionarModeloModal } from '@/components/modelos/AdicionarModeloModal'

interface TelaModelo {
  id: number
  ordem: number | null
  dados: string | null
  menu: {
    id: number
    nome: string
    slug: string
  }
}

export default function ModelosPage() {
  const params = useParams()
  const router = useRouter()
  const telaId = parseInt(params.id as string)
  
  const [modelos, setModelos] = useState<TelaModelo[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    fetchModelos()
  }, [telaId])

  const fetchModelos = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/tela/${telaId}/modelos`)
      if (response.ok) {
        const data = await response.json()
        setModelos(data)
      }
    } catch (error) {
      console.error('Error fetching modelos:', error)
    } finally {
      setLoading(false)
    }
  }

  const getImagePath = (menuSlug: string, dados: string | null) => {
    // Tentar extrair informações dos dados para determinar a imagem
    if (dados) {
      try {
        const parsed = JSON.parse(dados)
        if (parsed.modelo) {
          const imageMap: Record<string, string> = {
            'lista-tempo-municipio': 'lista-tempo-municipio-semana.png',
            'lista-tempo-municipio-semana': 'lista-tempo-municipio-semana.png',
            'lista-tempo-municipio-dia': 'lista-tempo-municipio-dia.png',
            'lista-mensagens': 'lista-mensagens.png',
            'previsao-tempo-cidade': 'lista-tempo-municipio-semana.png',
            'previsao-tempo-cidade-dias': 'lista-tempo-municipio-semana.png',
            'editor-texto-simples': 'lista-mensagens.png',
            'social-lista': 'lista-mensagens.png',
            'redes-sociais': 'lista-mensagens.png',
          }
          const imageName = imageMap[parsed.modelo] || 'lista-tempo-municipio-semana.png'
          return `/assets/uploads/modelos/${imageName}`
        }
      } catch (e) {
        // Ignorar erros de parsing
      }
    }

    // Fallback baseado no slug do menu
    const menuImageMap: Record<string, string> = {
      'texto': 'lista-mensagens.png',
      'previsao-tempo': 'lista-tempo-municipio-semana.png',
      'redes-sociais': 'lista-mensagens.png',
      'graficos': 'lista-tempo-municipio-semana.png',
      'iframe': 'lista-mensagens.png',
      'internet': 'lista-mensagens.png',
    }

    const imageName = menuImageMap[menuSlug] || 'lista-tempo-municipio-semana.png'
    return `/assets/uploads/modelos/${imageName}`
  }

  const handleModeloClick = (modeloId: number) => {
    router.push(`/dashboard/telas/${telaId}/modelos/${modeloId}/editar`)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Modelos da Tela</h1>
          <p className="text-gray-600 mt-2">Gerencie os modelos de exibição desta tela</p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
        </div>
      ) : (
        <div className="flex flex-wrap gap-4 mt-4">
          {modelos.map((modelo) => (
            <Card
              key={modelo.id}
              className="p-0 rounded-lg w-72 h-40 overflow-hidden cursor-pointer hover:shadow-lg transition-shadow relative group"
              onClick={() => handleModeloClick(modelo.id)}
            >
              <ModelImage
                src={getImagePath(modelo.menu.slug, modelo.dados)}
                alt={modelo.menu.nome}
                width={200}
                height={150}
                className="object-cover w-full h-full"
              />
              <CardTitle className="absolute text-base bottom-0 left-0 right-0 p-2 bg-black/50 text-white">
                {modelo.menu.nome}
              </CardTitle>
              {modelo.ordem && (
                <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                  #{modelo.ordem}
                </div>
              )}
            </Card>
          ))}

          {/* Card para adicionar novo modelo */}
          <Card
            className="p-0 rounded-lg w-72 h-40 overflow-hidden cursor-pointer hover:shadow-lg transition-all border-2 border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50/50 group"
            onClick={() => setModalOpen(true)}
          >
            <div className="flex flex-col items-center justify-center h-full bg-gray-50 group-hover:bg-blue-50/50 transition-colors">
              <Plus className="w-16 h-16 text-gray-400 group-hover:text-blue-500 transition-colors" />
              <CardTitle className="mt-2 text-gray-600 group-hover:text-blue-600 transition-colors">
                Adicionar Modelo
              </CardTitle>
            </div>
          </Card>
        </div>
      )}

      <AdicionarModeloModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        telaId={telaId}
        onModeloAdicionado={fetchModelos}
      />
    </div>
  )
}
