'use client'

import { useState, useEffect } from 'react'
import { DataTable, Column, Action } from '@/components/ui/data-table'
import { Button } from '@/components/ui/button'
import { Edit, Trash2, Plus } from 'lucide-react'
import { CidadeModal } from './modals/CidadeModal'

interface Cidade {
  id: number
  nome: string
  estado: {
    id: number
    nome: string
    uf: string
  }
}

export default function CidadesTable() {
  const [cidades, setCidades] = useState<Cidade[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    fetchCidades()
  }, [])

  const fetchCidades = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/config/cidades')
      if (response.ok) {
        const data = await response.json()
        setCidades(data)
      }
    } catch (error) {
      console.error('Error fetching cidades:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`/api/config/cidades/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        setCidades(cidades.filter(c => c.id !== id))
      }
    } catch (error) {
      console.error('Error deleting cidade:', error)
      alert('Erro ao excluir cidade')
    }
  }

  const columns: Column<Cidade>[] = [
    { id: 'id', header: '#', accessor: 'id', width: '80px', className: 'font-medium' },
    { id: 'nome', header: 'Nome', accessor: 'nome' },
    { id: 'estado', header: 'Estado', accessor: (row) => row.estado.nome },
    { id: 'sigla', header: 'UF', accessor: (row) => row.estado.sigla },
  ]

  const actions: Action<Cidade>[] = [
    {
      icon: <Edit className="w-4 h-4" />,
      onClick: (row) => alert(`Editar cidade ${row.id}`),
      className: 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100',
    },
    {
      icon: <Trash2 className="w-4 h-4" />,
      onClick: (row) => handleDelete(row.id),
      confirmMessage: 'Tem certeza que deseja excluir esta cidade?',
      className: 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100',
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Cidades</h2>
        <Button 
          className="bg-green-600 hover:bg-green-700"
          onClick={() => setModalOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Nova Cidade
        </Button>
      </div>
      <DataTable
        data={cidades}
        columns={columns}
        actions={actions}
        loading={loading}
        emptyMessage="Nenhuma cidade encontrada."
      />
      <CidadeModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSuccess={fetchCidades}
      />
    </div>
  )
}

