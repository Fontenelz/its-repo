'use client'

import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Loader2 } from 'lucide-react'

interface ModeloModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

interface Menu {
  id: number
  nome: string
  slug: string
}

export function ModeloModal({ open, onOpenChange, onSuccess }: ModeloModalProps) {
  const [loading, setLoading] = useState(false)
  const [menus, setMenus] = useState<Menu[]>([])
  const [formData, setFormData] = useState({
    nome: '',
    slug: '',
    menuId: '',
    imagem: '',
  })

  useEffect(() => {
    if (open) {
      fetchMenus()
      setFormData({ nome: '', slug: '', menuId: '', imagem: '' })
    }
  }, [open])

  const fetchMenus = async () => {
    try {
      const response = await fetch('/api/config/menus')
      if (response.ok) {
        const data = await response.json()
        setMenus(data)
      }
    } catch (error) {
      console.error('Error fetching menus:', error)
      // Se não houver API de menus, usar valores padrão
      setMenus([
        { id: 1, nome: 'Texto', slug: 'texto' },
        { id: 2, nome: 'Previsão do Tempo', slug: 'previsao-tempo' },
        { id: 3, nome: 'Redes Sociais', slug: 'redes-sociais' },
      ])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.menuId) {
      alert('Menu é obrigatório')
      return
    }

    try {
      setLoading(true)
      const response = await fetch('/api/config/modelos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          nome: formData.nome || null,
          slug: formData.slug || null,
          imagem: formData.imagem || null,
        }),
      })

      if (response.ok) {
        onSuccess()
        onOpenChange(false)
        setFormData({ nome: '', slug: '', menuId: '', imagem: '' })
      } else {
        const error = await response.json()
        alert(error.error || 'Erro ao criar modelo')
      }
    } catch (error) {
      console.error('Error creating modelo:', error)
      alert('Erro ao criar modelo')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Novo Modelo</DialogTitle>
          <DialogDescription>
            Preencha os dados para criar um novo modelo
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="menuId">Menu *</Label>
              <Select
                value={formData.menuId}
                onValueChange={(value) => setFormData({ ...formData, menuId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione um menu" />
                </SelectTrigger>
                <SelectContent>
                  {menus.map((menu) => (
                    <SelectItem key={menu.id} value={menu.id.toString()}>
                      {menu.nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="nome">Nome</Label>
              <Input
                id="nome"
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                placeholder="Nome do modelo"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="slug">Slug</Label>
              <Input
                id="slug"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                placeholder="slug-do-modelo"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="imagem">Imagem</Label>
              <Input
                id="imagem"
                value={formData.imagem}
                onChange={(e) => setFormData({ ...formData, imagem: e.target.value })}
                placeholder="/assets/uploads/modelos/imagem.png"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={loading} className="bg-green-600 hover:bg-green-700">
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Salvando...
                </>
              ) : (
                'Salvar'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

