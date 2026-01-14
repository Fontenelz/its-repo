'use client'

import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Card, CardHeader } from '@/components/ui/card'
import { ModelImage } from '@/components/ui/model-image'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'

interface Modelo {
  id: number
  nome: string | null
  slug: string | null
  imagem: string | null
  menu: {
    id: number
    nome: string
    slug: string
  }
}

interface AdicionarModeloModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  telaId: number
  onModeloAdicionado: () => void
}

export function AdicionarModeloModal({
  open,
  onOpenChange,
  telaId,
  onModeloAdicionado,
}: AdicionarModeloModalProps) {
  const [modelos, setModelos] = useState<Modelo[]>([])
  const [loading, setLoading] = useState(false)
  const [adding, setAdding] = useState<number | null>(null)

  useEffect(() => {
    if (open) {
      fetchModelos()
    }
  }, [open])

  const fetchModelos = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/modelos/disponiveis')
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

  const handleAddModelo = async (modelo: Modelo) => {
    try {
      setAdding(modelo.id)
      const response = await fetch(`/api/tela/${telaId}/modelos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          menuId: modelo.menu.id,
          dados: {},
        }),
      })

      if (response.ok) {
        onModeloAdicionado()
        onOpenChange(false)
      } else {
        const error = await response.json()
        alert(error.error || 'Erro ao adicionar modelo')
      }
    } catch (error) {
      console.error('Error adding modelo:', error)
      alert('Erro ao adicionar modelo')
    } finally {
      setAdding(null)
    }
  }

  const getImagePath = (modelo: Modelo) => {
    // Se o modelo tem imagem definida, usar ela
    if (modelo.imagem) {
      return modelo.imagem.startsWith('/') 
        ? modelo.imagem 
        : `/assets/uploads/modelos/${modelo.imagem}`
    }

    // Fallback: mapear slugs para nomes de arquivos de imagem existentes
    if (!modelo.slug) return '/assets/default-modelo.png'
    
    const imageMap: Record<string, string> = {
      'lista-tempo-municipio': 'lista-tempo-municipio-semana.png',
      'lista-tempo-municipio-semana': 'lista-tempo-municipio-semana.png',
      'lista-tempo-municipio-dia': 'lista-tempo-municipio-dia.png',
      'lista-mensagens': 'lista-mensagens.png',
      'previsao-tempo-cidade': 'lista-tempo-municipio-semana.png',
      'editor-texto-simples': 'lista-mensagens.png', // Placeholder
      'social-lista': 'lista-mensagens.png', // Placeholder
      'redes-sociais': 'lista-mensagens.png', // Placeholder
    }

    const imageName = imageMap[modelo.slug] || 'lista-tempo-municipio-semana.png'
    return `/assets/uploads/modelos/${imageName}`
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Adicionar Modelo à Tela</DialogTitle>
          <DialogDescription>
            Selecione um modelo para adicionar à tela
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
          </div>
        ) : modelos.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            Nenhum modelo disponível
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
            {modelos.map((modelo) => (
              <Card
                key={modelo.id}
                className="relative group cursor-pointer hover:shadow-lg transition-shadow overflow-hidden"
              >
                <CardHeader className="p-0">
                  <div className="relative w-full h-32 overflow-hidden">
                    <ModelImage
                      src={getImagePath(modelo)}
                      alt={modelo.nome || `Modelo ${modelo.id}`}
                      width={200}
                      height={150}
                      className="object-cover w-full h-full"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <Button
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity bg-green-600 hover:bg-green-700"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleAddModelo(modelo)
                        }}
                        disabled={adding === modelo.id}
                      >
                        {adding === modelo.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          'Adicionar'
                        )}
                      </Button>
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm truncate">
                      {modelo.nome || `Modelo ${modelo.id}`}
                    </h3>
                    <p className="text-xs text-gray-500 truncate">
                      {modelo.menu.nome}
                    </p>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

