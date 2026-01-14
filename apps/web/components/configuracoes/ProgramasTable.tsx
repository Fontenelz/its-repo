'use client'

import { useState, useEffect } from 'react'
import { DataTable, Column, Action } from '@/components/ui/data-table'
import { Button } from '@/components/ui/button'
import { Edit, Trash2, Plus } from 'lucide-react'
import { ProgramaModal } from './modals/ProgramaModal'

interface Programa {
  id: number
  nome: string
  nomeAbreviado: string | null
  status: number
  createdAt: string
}

export default function ProgramasTable() {
  const [programas, setProgramas] = useState<Programa[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    fetchProgramas()
  }, [])

  const fetchProgramas = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/config/programas')
      if (response.ok) {
        const data = await response.json()
        setProgramas(data)
      }
    } catch (error) {
      console.error('Error fetching programas:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`/api/config/programas/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        setProgramas(programas.filter(p => p.id !== id))
      }
    } catch (error) {
      console.error('Error deleting programa:', error)
      alert('Erro ao excluir programa')
    }
  }

  const columns: Column<Programa>[] = [
    { id: 'id', header: '#', accessor: 'id', width: '80px', className: 'font-medium' },
    { id: 'nome', header: 'Nome', accessor: 'nome' },
    { id: 'nomeAbreviado', header: 'Nome Abreviado', accessor: 'nomeAbreviado', cell: (row) => row.nomeAbreviado || '-' },
    { 
      id: 'status', 
      header: 'Status', 
      cell: (row) => (
        <span className={row.status === 1 ? 'text-green-600 font-semibold' : 'text-gray-400'}>
          {row.status === 1 ? 'Ativo' : 'Inativo'}
        </span>
      )
    },
    { id: 'createdAt', header: 'Criado em', cell: (row) => new Date(row.createdAt).toLocaleDateString('pt-BR') },
  ]

  const actions: Action<Programa>[] = [
    {
      icon: <Edit className="w-4 h-4" />,
      onClick: (row) => alert(`Editar programa ${row.id}`),
      className: 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100',
    },
    {
      icon: <Trash2 className="w-4 h-4" />,
      onClick: (row) => handleDelete(row.id),
      confirmMessage: 'Tem certeza que deseja excluir este programa?',
      className: 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100',
      disabled: (row) => row.status === 1,
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Programas</h2>
        <Button 
          className="bg-green-600 hover:bg-green-700"
          onClick={() => setModalOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Novo Programa
        </Button>
      </div>
      <DataTable
        data={programas}
        columns={columns}
        actions={actions}
        loading={loading}
        emptyMessage="Nenhum programa encontrado."
      />
      <ProgramaModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSuccess={fetchProgramas}
      />
    </div>
  )
}

