'use client'

import { useState, useEffect } from 'react'
import { DataTable, Column, Action } from '@/components/ui/data-table'
import { Button } from '@/components/ui/button'
import { Edit, Trash2, Plus } from 'lucide-react'
import { PermissaoModal } from './modals/PermissaoModal'

interface Permissao {
  id: number
  name: string
}

export default function PermissoesTable() {
  const [permissoes, setPermissoes] = useState<Permissao[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    fetchPermissoes()
  }, [])

  const fetchPermissoes = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/config/permissoes')
      if (response.ok) {
        const data = await response.json()
        setPermissoes(data)
      }
    } catch (error) {
      console.error('Error fetching permissoes:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`/api/config/permissoes/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        setPermissoes(permissoes.filter(p => p.id !== id))
      }
    } catch (error) {
      console.error('Error deleting permissao:', error)
      alert('Erro ao excluir permissão')
    }
  }

  const columns: Column<Permissao>[] = [
    { id: 'id', header: '#', accessor: 'id', width: '80px', className: 'font-medium' },
    { id: 'name', header: 'Nome', accessor: 'name' },
  ]

  const actions: Action<Permissao>[] = [
    {
      icon: <Edit className="w-4 h-4" />,
      onClick: (row) => alert(`Editar permissão ${row.id}`),
      className: 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100',
    },
    {
      icon: <Trash2 className="w-4 h-4" />,
      onClick: (row) => handleDelete(row.id),
      confirmMessage: 'Tem certeza que deseja excluir esta permissão?',
      className: 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100',
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Permissões</h2>
        <Button 
          className="bg-green-600 hover:bg-green-700"
          onClick={() => setModalOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Nova Permissão
        </Button>
      </div>
      <DataTable
        data={permissoes}
        columns={columns}
        actions={actions}
        loading={loading}
        emptyMessage="Nenhuma permissão encontrada."
      />
      <PermissaoModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSuccess={fetchPermissoes}
      />
    </div>
  )
}

