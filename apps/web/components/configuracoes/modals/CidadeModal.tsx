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

interface CidadeModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

interface Estado {
  id: number
  nome: string
  uf: string
}

export function CidadeModal({ open, onOpenChange, onSuccess }: CidadeModalProps) {
  const [loading, setLoading] = useState(false)
  const [estados, setEstados] = useState<Estado[]>([])
  const [formData, setFormData] = useState({
    nome: '',
    estadoId: '',
  })

  useEffect(() => {
    if (open) {
      fetchEstados()
      setFormData({ nome: '', estadoId: '' })
    }
  }, [open])

  const fetchEstados = async () => {
    try {
      const response = await fetch('/api/config/estados')
      if (response.ok) {
        const data = await response.json()
        setEstados(data)
      }
    } catch (error) {
      console.error('Error fetching estados:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.nome || !formData.estadoId) {
      alert('Nome e estado são obrigatórios')
      return
    }

    try {
      setLoading(true)
      const response = await fetch('/api/config/cidades', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        onSuccess()
        onOpenChange(false)
        setFormData({ nome: '', estadoId: '' })
      } else {
        const error = await response.json()
        alert(error.error || 'Erro ao criar cidade')
      }
    } catch (error) {
      console.error('Error creating cidade:', error)
      alert('Erro ao criar cidade')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Nova Cidade</DialogTitle>
          <DialogDescription>
            Preencha os dados para criar uma nova cidade
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="nome">Nome *</Label>
              <Input
                id="nome"
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                placeholder="Nome da cidade"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="estadoId">Estado *</Label>
              <Select
                value={formData.estadoId}
                onValueChange={(value) => setFormData({ ...formData, estadoId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione um estado" />
                </SelectTrigger>
                <SelectContent>
                  {estados.map((estado) => (
                    <SelectItem key={estado.id} value={estado.id.toString()}>
                      {estado.nome} ({estado.sigla})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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

