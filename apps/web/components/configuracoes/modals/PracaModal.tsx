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

interface PracaModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

interface Cidade {
  id: number
  nome: string
  estado: {
    nome: string
    sigla: string
  }
}

export function PracaModal({ open, onOpenChange, onSuccess }: PracaModalProps) {
  const [loading, setLoading] = useState(false)
  const [cidades, setCidades] = useState<Cidade[]>([])
  const [formData, setFormData] = useState({
    praca: '',
    cidadeId: '',
    status: '1',
  })

  useEffect(() => {
    if (open) {
      fetchCidades()
      setFormData({ praca: '', cidadeId: '', status: '1' })
    }
  }, [open])

  const fetchCidades = async () => {
    try {
      const response = await fetch('/api/config/cidades')
      if (response.ok) {
        const data = await response.json()
        setCidades(data)
      }
    } catch (error) {
      console.error('Error fetching cidades:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.praca || !formData.cidadeId) {
      alert('Praça e cidade são obrigatórios')
      return
    }

    try {
      setLoading(true)
      const response = await fetch('/api/config/pracas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          praca: formData.praca,
          cidadeId: formData.cidadeId,
          status: parseInt(formData.status)
        }),
      })

      if (response.ok) {
        onSuccess()
        onOpenChange(false)
        setFormData({ praca: '', cidadeId: '', status: '1' })
      } else {
        const error = await response.json()
        alert(error.error || 'Erro ao criar praça')
      }
    } catch (error) {
      console.error('Error creating praca:', error)
      alert('Erro ao criar praça')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Nova Praça</DialogTitle>
          <DialogDescription>
            Preencha os dados para criar uma nova praça
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="praca">Praça *</Label>
              <Input
                id="praca"
                value={formData.praca}
                onChange={(e) => setFormData({ ...formData, praca: e.target.value })}
                placeholder="Nome da praça"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cidadeId">Cidade *</Label>
              <Select
                value={formData.cidadeId}
                onValueChange={(value) => setFormData({ ...formData, cidadeId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione uma cidade" />
                </SelectTrigger>
                <SelectContent>
                  {cidades.map((cidade) => (
                    <SelectItem key={cidade.id} value={cidade.id.toString()}>
                      {cidade.nome} - {cidade.estado.sigla}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status *</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Ativo</SelectItem>
                  <SelectItem value="0">Inativo</SelectItem>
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

