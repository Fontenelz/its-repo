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
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Loader2 } from 'lucide-react'

interface ProgramaModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

interface Praca {
  id: number
  praca: string
  cidade: {
    nome: string
    estado: {
      sigla: string
    }
  }
}

export function ProgramaModal({ open, onOpenChange, onSuccess }: ProgramaModalProps) {
  const [loading, setLoading] = useState(false)
  const [pracas, setPracas] = useState<Praca[]>([])
  const [formData, setFormData] = useState({
    nome: '',
    nomeAbreviado: '',
    status: 1,
    pracaId: '',
  })

  useEffect(() => {
    if (open) {
      fetchPracas()
      setFormData({ nome: '', nomeAbreviado: '', status: 1, pracaId: '' })
    }
  }, [open])

  const fetchPracas = async () => {
    try {
      const response = await fetch('/api/config/pracas')
      if (response.ok) {
        const data = await response.json()
        setPracas(data)
      }
    } catch (error) {
      console.error('Error fetching pracas:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.nome || !formData.pracaId) {
      alert('Nome e praça são obrigatórios')
      return
    }

    try {
      setLoading(true)
      const response = await fetch('/api/config/programas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome: formData.nome,
          nomeAbreviado: formData.nomeAbreviado || null,
          status: formData.status,
          pracaId: formData.pracaId,
        }),
      })

      if (response.ok) {
        onSuccess()
        onOpenChange(false)
        setFormData({ nome: '', nomeAbreviado: '', status: 1, pracaId: '' })
      } else {
        const error = await response.json()
        alert(error.error || 'Erro ao criar programa')
      }
    } catch (error) {
      console.error('Error creating programa:', error)
      alert('Erro ao criar programa')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Novo Programa</DialogTitle>
          <DialogDescription>
            Preencha os dados para criar um novo programa
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="pracaId">Praça *</Label>
              <Select
                value={formData.pracaId}
                onValueChange={(value) => setFormData({ ...formData, pracaId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione uma praça" />
                </SelectTrigger>
                <SelectContent>
                  {pracas.map((praca) => (
                    <SelectItem key={praca.id} value={praca.id.toString()}>
                      {praca.praca} - {praca.cidade.nome}/{praca.cidade.estado.sigla}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="nome">Nome *</Label>
              <Input
                id="nome"
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                placeholder="Nome do programa"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="nomeAbreviado">Nome Abreviado</Label>
              <Input
                id="nomeAbreviado"
                value={formData.nomeAbreviado}
                onChange={(e) => setFormData({ ...formData, nomeAbreviado: e.target.value })}
                placeholder="Nome abreviado"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="status"
                checked={formData.status === 1}
                onCheckedChange={(checked) => setFormData({ ...formData, status: checked ? 1 : 0 })}
              />
              <Label htmlFor="status">Status Ativo</Label>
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

