'use client'

import { useState, useEffect } from 'react'
import { DataTable, Column, Action } from '@/components/ui/data-table'
import { Button } from '@/components/ui/button'
import { Edit, Trash2, Plus } from 'lucide-react'
import { PracaModal } from './modals/PracaModal'

interface Praca {
  id: number
  praca: string
  status: number
  cidade: {
    id: number
    nome: string
    estado: {
      id: number
      nome: string
      sigla: string
    }
  }
}

export default function PracasTable() {
  const [pracas, setPracas] = useState<Praca[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    fetchPracas()
  }, [])

  const fetchPracas = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/config/pracas')
      if (response.ok) {
        const data = await response.json()
        setPracas(data)
      }
    } catch (error) {
      console.error('Error fetching pracas:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`/api/config/pracas/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        setPracas(pracas.filter(p => p.id !== id))
      }
    } catch (error) {
      console.error('Error deleting praca:', error)
      alert('Erro ao excluir praça')
    }
  }

  const columns: Column<Praca>[] = [
    { id: 'id', header: '#', accessor: 'id', width: '80px', className: 'font-medium' },
    { id: 'praca', header: 'Praça', accessor: 'praca' },
    { id: 'cidade', header: 'Cidade', accessor: (row) => row.cidade.nome },
    { id: 'estado', header: 'Estado', accessor: (row) => `${row.cidade.estado.nome} (${row.cidade.estado.sigla})` },
    { id: 'status', header: 'Status', accessor: (row) => row.status === 1 ? 'Ativo' : 'Inativo' },
  ]

  const actions: Action<Praca>[] = [
    {
      icon: <Edit className="w-4 h-4" />,
      onClick: (row) => alert(`Editar praça ${row.id}`),
      className: 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100',
    },
    {
      icon: <Trash2 className="w-4 h-4" />,
      onClick: (row) => handleDelete(row.id),
      confirmMessage: 'Tem certeza que deseja excluir esta praça?',
      className: 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100',
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Praças</h2>
        <Button 
          className="bg-green-600 hover:bg-green-700"
          onClick={() => setModalOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Nova Praça
        </Button>
      </div>
      <DataTable
        data={pracas}
        columns={columns}
        actions={actions}
        loading={loading}
        emptyMessage="Nenhuma praça encontrada."
      />
      <PracaModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSuccess={fetchPracas}
      />
    </div>
  )
}

