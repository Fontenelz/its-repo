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

interface BaseModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

interface Programa {
  id: number
  nome: string
}

export function BaseModal({ open, onOpenChange, onSuccess }: BaseModalProps) {
  const [loading, setLoading] = useState(false)
  const [programas, setProgramas] = useState<Programa[]>([])
  const [formData, setFormData] = useState({
    nome: '',
    programaId: '',
    alinhamento: 'left',
  })

  useEffect(() => {
    if (open) {
      fetchProgramas()
      setFormData({ nome: '', programaId: '', alinhamento: 'left' })
    }
  }, [open])

  const fetchProgramas = async () => {
    try {
      const response = await fetch('/api/config/programas')
      if (response.ok) {
        const data = await response.json()
        setProgramas(data)
      }
    } catch (error) {
      console.error('Error fetching programas:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.nome || !formData.programaId) {
      alert('Nome e programa são obrigatórios')
      return
    }

    try {
      setLoading(true)
      const response = await fetch('/api/config/bases', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        onSuccess()
        onOpenChange(false)
        setFormData({ nome: '', programaId: '', alinhamento: 'left' })
      } else {
        const error = await response.json()
        alert(error.error || 'Erro ao criar base')
      }
    } catch (error) {
      console.error('Error creating base:', error)
      alert('Erro ao criar base')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Nova Base</DialogTitle>
          <DialogDescription>
            Preencha os dados para criar uma nova base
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
                placeholder="Nome da base"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="programaId">Programa *</Label>
              <Select
                value={formData.programaId}
                onValueChange={(value) => setFormData({ ...formData, programaId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione um programa" />
                </SelectTrigger>
                <SelectContent>
                  {programas.map((programa) => (
                    <SelectItem key={programa.id} value={programa.id.toString()}>
                      {programa.nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="alinhamento">Alinhamento</Label>
              <Select
                value={formData.alinhamento}
                onValueChange={(value) => setFormData({ ...formData, alinhamento: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="left">Esquerda</SelectItem>
                  <SelectItem value="center">Centro</SelectItem>
                  <SelectItem value="right">Direita</SelectItem>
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

