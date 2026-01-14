'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface Programa {
  id: number
  nome: string
  nomeAbreviado: string | null
}

interface Tela {
  id: number
  programaId: number
  dataExibicao: Date
  ativa: number
  preview: number
}

interface TelaFormProps {
  programas: Programa[]
  tela?: Tela
}

export default function TelaForm({ programas, tela }: TelaFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    programaId: tela?.programaId || programas[0]?.id || '',
    dataExibicao: tela ? new Date(tela.dataExibicao).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
    ativa: tela?.ativa || 0,
    preview: tela?.preview || 0,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const url = tela ? `/api/tela/${tela.id}` : '/api/tela'
      const method = tela ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        router.push('/dashboard/telas')
        router.refresh()
      } else {
        const error = await response.json()
        alert(error.error || 'Erro ao salvar tela')
      }
    } catch (error) {
      console.error('Error saving tela:', error)
      alert('Erro ao salvar tela')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{tela ? 'Editar Tela' : 'Nova Tela'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="programaId">Programa</Label>
            <select
              id="programaId"
              value={formData.programaId}
              onChange={(e) => setFormData({ ...formData, programaId: parseInt(e.target.value) })}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              required
            >
              {programas.map((programa) => (
                <option key={programa.id} value={programa.id}>
                  {programa.nome}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dataExibicao">Data de Exibição</Label>
            <Input
              id="dataExibicao"
              type="date"
              value={formData.dataExibicao}
              onChange={(e) => setFormData({ ...formData, dataExibicao: e.target.value })}
              required
            />
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="ativa"
              checked={formData.ativa === 1}
              onChange={(e) => setFormData({ ...formData, ativa: e.target.checked ? 1 : 0 })}
              className="h-4 w-4"
            />
            <Label htmlFor="ativa">Tela Ativa</Label>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="preview"
              checked={formData.preview === 1}
              onChange={(e) => setFormData({ ...formData, preview: e.target.checked ? 1 : 0 })}
              className="h-4 w-4"
            />
            <Label htmlFor="preview">Tela Preview</Label>
          </div>

          <div className="flex gap-2">
            <Button type="submit" disabled={loading}>
              {loading ? 'Salvando...' : 'Salvar'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push('/dashboard/telas')}
            >
              Cancelar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

