'use client'

import { useState, useEffect } from 'react'
import { DataTable, Column, Action } from '@/components/ui/data-table'
import { Button } from '@/components/ui/button'
import { Edit, Trash2, Plus } from 'lucide-react'
import { BaseModal } from './modals/BaseModal'

interface Base {
  id: number
  nome: string
  alinhamento: string
  programa: {
    id: number
    nome: string
  }
  createdAt: string
}

export default function BasesTable() {
  const [bases, setBases] = useState<Base[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    fetchBases()
  }, [])

  const fetchBases = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/config/bases')
      if (response.ok) {
        const data = await response.json()
        setBases(data)
      }
    } catch (error) {
      console.error('Error fetching bases:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`/api/config/bases/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        setBases(bases.filter(b => b.id !== id))
      }
    } catch (error) {
      console.error('Error deleting base:', error)
      alert('Erro ao excluir base')
    }
  }

  const columns: Column<Base>[] = [
    { id: 'id', header: '#', accessor: 'id', width: '80px', className: 'font-medium' },
    { id: 'nome', header: 'Nome', accessor: 'nome' },
    { id: 'programa', header: 'Programa', accessor: (row) => row.programa.nome },
    { id: 'alinhamento', header: 'Alinhamento', accessor: 'alinhamento' },
    { id: 'createdAt', header: 'Criado em', cell: (row) => new Date(row.createdAt).toLocaleDateString('pt-BR') },
  ]

  const actions: Action<Base>[] = [
    {
      icon: <Edit className="w-4 h-4" />,
      onClick: (row) => alert(`Editar base ${row.id}`),
      className: 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100',
    },
    {
      icon: <Trash2 className="w-4 h-4" />,
      onClick: (row) => handleDelete(row.id),
      confirmMessage: 'Tem certeza que deseja excluir esta base?',
      className: 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100',
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Bases</h2>
        <Button 
          className="bg-green-600 hover:bg-green-700"
          onClick={() => setModalOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Nova Base
        </Button>
      </div>
      <DataTable
        data={bases}
        columns={columns}
        actions={actions}
        loading={loading}
        emptyMessage="Nenhuma base encontrada."
      />
      <BaseModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSuccess={fetchBases}
      />
    </div>
  )
}

