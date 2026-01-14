'use client'

import { useRouter } from 'next/navigation'
import { DataTable, Column, Action } from '@/components/ui/data-table'
import { Edit, Eye } from 'lucide-react'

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

interface ModelosTableExampleProps {
  modelos: Modelo[]
}

export default function ModelosTableExample({ modelos }: ModelosTableExampleProps) {
  const router = useRouter()

  const columns: Column<Modelo>[] = [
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
      accessor: (row) => row.nome || `Modelo #${row.id}`,
    },
    {
      id: 'menu',
      header: 'Menu',
      accessor: (row) => row.menu.nome,
    },
    {
      id: 'slug',
      header: 'Slug',
      accessor: 'slug',
      cell: (row) => row.slug || '-',
    },
  ]

  const actions: Action<Modelo>[] = [
    {
      icon: <Eye className="w-4 h-4" />,
      label: 'Ver',
      onClick: (row) => router.push(`/dashboard/modelos/${row.id}`),
      className: 'bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100',
    },
    {
      icon: <Edit className="w-4 h-4" />,
      onClick: (row) => router.push(`/dashboard/modelos/${row.id}/editar`),
      className: 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100',
    },
  ]

  return (
    <DataTable
      data={modelos}
      columns={columns}
      actions={actions}
      emptyMessage="Nenhum modelo encontrado."
    />
  )
}

