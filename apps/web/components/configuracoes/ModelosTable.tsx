'use client'

import { useState, useEffect } from 'react'
import { DataTable, Column, Action } from '@/components/ui/data-table'
import { Button } from '@/components/ui/button'
import { Edit, Trash2, Plus } from 'lucide-react'
import { ModeloModal } from './modals/ModeloModal'

interface Modelo {
  id: number
  nome: string | null
  slug: string | null
  menu: {
    id: number
    nome: string
    slug: string
  }
}

export default function ModelosTable() {
  const [modelos, setModelos] = useState<Modelo[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    fetchModelos()
  }, [])

  const fetchModelos = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/config/modelos')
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

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`/api/config/modelos/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        setModelos(modelos.filter(m => m.id !== id))
      }
    } catch (error) {
      console.error('Error deleting modelo:', error)
      alert('Erro ao excluir modelo')
    }
  }

  const columns: Column<Modelo>[] = [
    { id: 'id', header: '#', accessor: 'id', width: '80px', className: 'font-medium' },
    { id: 'nome', header: 'Nome', accessor: (row) => row.nome || `Modelo #${row.id}` },
    { id: 'slug', header: 'Slug', accessor: 'slug', cell: (row) => row.slug || '-' },
    { id: 'menu', header: 'Menu', accessor: (row) => row.menu.nome },
  ]

  const actions: Action<Modelo>[] = [
    {
      icon: <Edit className="w-4 h-4" />,
      onClick: (row) => alert(`Editar modelo ${row.id}`),
      className: 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100',
    },
    {
      icon: <Trash2 className="w-4 h-4" />,
      onClick: (row) => handleDelete(row.id),
      confirmMessage: 'Tem certeza que deseja excluir este modelo?',
      className: 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100',
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Modelos</h2>
        <Button 
          className="bg-green-600 hover:bg-green-700"
          onClick={() => setModalOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Novo Modelo
        </Button>
      </div>
      <DataTable
        data={modelos}
        columns={columns}
        actions={actions}
        loading={loading}
        emptyMessage="Nenhum modelo encontrado."
      />
      <ModeloModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSuccess={fetchModelos}
      />
    </div>
  )
}

