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

interface UsuarioModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

interface Perfil {
  id: number
  name: string
}

export function UsuarioModal({ open, onOpenChange, onSuccess }: UsuarioModalProps) {
  const [loading, setLoading] = useState(false)
  const [perfis, setPerfis] = useState<Perfil[]>([])
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    profileId: '',
  })

  useEffect(() => {
    if (open) {
      fetchPerfis()
      // Reset form when opening
      setFormData({ name: '', email: '', password: '', profileId: '' })
    }
  }, [open])

  const fetchPerfis = async () => {
    try {
      const response = await fetch('/api/config/perfis')
      if (response.ok) {
        const data = await response.json()
        setPerfis(data)
      }
    } catch (error) {
      console.error('Error fetching perfis:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.password || !formData.profileId) {
      alert('Preencha todos os campos obrigatórios')
      return
    }

    try {
      setLoading(true)
      const response = await fetch('/api/config/usuarios', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        onSuccess()
        onOpenChange(false)
        setFormData({ name: '', email: '', password: '', profileId: '' })
      } else {
        const error = await response.json()
        alert(error.error || 'Erro ao criar usuário')
      }
    } catch (error) {
      console.error('Error creating usuario:', error)
      alert('Erro ao criar usuário')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Novo Usuário</DialogTitle>
          <DialogDescription>
            Preencha os dados para criar um novo usuário
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nome *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Nome completo"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="email@exemplo.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Senha *</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Senha"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="profileId">Perfil *</Label>
              <Select
                value={formData.profileId}
                onValueChange={(value) => setFormData({ ...formData, profileId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione um perfil" />
                </SelectTrigger>
                <SelectContent>
                  {perfis.map((perfil) => (
                    <SelectItem key={perfil.id} value={perfil.id.toString()}>
                      {perfil.name}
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

