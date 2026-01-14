'use client'

import { useState, useEffect } from 'react'
import { DataTable, Column, Action } from '@/components/ui/data-table'
import { Button } from '@/components/ui/button'
import { Edit, Trash2, Plus, Loader2 } from 'lucide-react'
import { PerfilModal } from './modals/PerfilModal'

interface Perfil {
  id: number
  name: string
}

export default function PerfisTable() {
  const [perfis, setPerfis] = useState<Perfil[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    fetchPerfis()
  }, [])

  const fetchPerfis = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/config/perfis')
      if (response.ok) {
        const data = await response.json()
        setPerfis(data)
      }
    } catch (error) {
      console.error('Error fetching perfis:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`/api/config/perfis/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        setPerfis(perfis.filter(p => p.id !== id))
      }
    } catch (error) {
      console.error('Error deleting perfil:', error)
      alert('Erro ao excluir perfil')
    }
  }

  const columns: Column<Perfil>[] = [
    { id: 'id', header: '#', accessor: 'id', width: '80px', className: 'font-medium' },
    { id: 'name', header: 'Nome', accessor: 'name' },
  ]

  const actions: Action<Perfil>[] = [
    {
      icon: <Edit className="w-4 h-4" />,
      onClick: (row) => alert(`Editar perfil ${row.id}`),
      className: 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100',
    },
    {
      icon: <Trash2 className="w-4 h-4" />,
      onClick: (row) => handleDelete(row.id),
      confirmMessage: 'Tem certeza que deseja excluir este perfil?',
      className: 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100',
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Perfis</h2>
        <Button 
          className="bg-green-600 hover:bg-green-700"
          onClick={() => setModalOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Novo Perfil
        </Button>
      </div>
      <DataTable
        data={perfis}
        columns={columns}
        actions={actions}
        loading={loading}
        emptyMessage="Nenhum perfil encontrado."
      />
      <PerfilModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSuccess={fetchPerfis}
      />
    </div>
  )
}

