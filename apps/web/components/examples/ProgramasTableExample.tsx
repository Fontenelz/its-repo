'use client'

import { useRouter } from 'next/navigation'
import { DataTable, Column, Action } from '@/components/ui/data-table'
import { Edit, Trash2, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Switch } from '@/components/ui/switch'

interface Programa {
  id: number
  nome: string
  nomeAbreviado: string | null
  status: number
  createdAt: string
}

interface ProgramasTableExampleProps {
  programas: Programa[]
}

export default function ProgramasTableExample({ programas }: ProgramasTableExampleProps) {
  const router = useRouter()

  const handleToggleStatus = async (id: number, currentStatus: number) => {
    try {
      const response = await fetch(`/api/programas/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: currentStatus === 1 ? 0 : 1 }),
      })

      if (response.ok) {
        router.refresh()
      }
    } catch (error) {
      console.error('Error toggling programa:', error)
    }
  }

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`/api/programas/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        router.refresh()
      }
    } catch (error) {
      console.error('Error deleting programa:', error)
    }
  }

  const columns: Column<Programa>[] = [
    {
      id: 'id',
      header: '#',
      accessor: 'id',
      width: '80px',
      className: 'font-medium',
    },
    {
      id: 'nome',
      header: 'Nome',
      accessor: 'nome',
    },
    {
      id: 'nomeAbreviado',
      header: 'Nome Abreviado',
      accessor: 'nomeAbreviado',
      cell: (row) => row.nomeAbreviado || '-',
    },
    {
      id: 'status',
      header: 'Status',
      cell: (row) => (
        <div className="flex items-center gap-2">
          <Switch
            checked={row.status === 1}
            onCheckedChange={() => handleToggleStatus(row.id, row.status)}
          />
          <span className={row.status === 1 ? 'text-green-600' : 'text-gray-400'}>
            {row.status === 1 ? 'Ativo' : 'Inativo'}
          </span>
        </div>
      ),
    },
    {
      id: 'createdAt',
      header: 'Criado em',
      cell: (row) => new Date(row.createdAt).toLocaleDateString('pt-BR'),
    },
  ]

  const actions: Action<Programa>[] = [
    {
      icon: <Edit className="w-4 h-4" />,
      onClick: (row) => router.push(`/dashboard/programas/${row.id}`),
      className: 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100',
    },
    {
      icon: <Trash2 className="w-4 h-4" />,
      onClick: (row) => handleDelete(row.id),
      confirmMessage: 'Tem certeza que deseja excluir este programa?',
      className: 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100',
      disabled: (row) => row.status === 1, // Não pode deletar programa ativo
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Programas</h2>
        <Link href="/dashboard/programas/novo">
          <Button className="bg-green-600 hover:bg-green-700">
            <Plus className="w-4 h-4 mr-2" />
            Novo Programa
          </Button>
        </Link>
      </div>

      <DataTable
        data={programas}
        columns={columns}
        actions={actions}
        emptyMessage="Nenhum programa encontrado."
      />
    </div>
  )
}

