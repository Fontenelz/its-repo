'use client'

import { useRouter } from 'next/navigation'
import { DataTable, Column, Action } from '@/components/ui/data-table'
import { Edit, Trash2, UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface Usuario {
  id: number
  name: string
  email: string
  profile: {
    id: number
    name: string
  }
  createdAt: string
}

interface UsuariosTableExampleProps {
  usuarios: Usuario[]
}

export default function UsuariosTableExample({ usuarios }: UsuariosTableExampleProps) {
  const router = useRouter()

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`/api/usuarios/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        router.refresh()
      }
    } catch (error) {
      console.error('Error deleting usuario:', error)
    }
  }

  const columns: Column<Usuario>[] = [
    {
      id: 'id',
      header: '#',
      accessor: 'id',
      width: '80px',
      className: 'font-medium',
    },
    {
      id: 'name',
      header: 'Nome',
      accessor: 'name',
    },
    {
      id: 'email',
      header: 'Email',
      accessor: 'email',
    },
    {
      id: 'profile',
      header: 'Perfil',
      accessor: (row) => row.profile.name,
    },
    {
      id: 'createdAt',
      header: 'Criado em',
      cell: (row) => new Date(row.createdAt).toLocaleDateString('pt-BR'),
    },
  ]

  const actions: Action<Usuario>[] = [
    {
      icon: <Edit className="w-4 h-4" />,
      onClick: (row) => router.push(`/dashboard/usuarios/${row.id}`),
      className: 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100',
    },
    {
      icon: <Trash2 className="w-4 h-4" />,
      onClick: (row) => handleDelete(row.id),
      confirmMessage: 'Tem certeza que deseja excluir este usuário?',
      className: 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100',
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Usuários</h2>
        <Link href="/dashboard/usuarios/novo">
          <Button className="bg-green-600 hover:bg-green-700">
            <UserPlus className="w-4 h-4 mr-2" />
            Novo Usuário
          </Button>
        </Link>
      </div>

      <DataTable
        data={usuarios}
        columns={columns}
        actions={actions}
        emptyMessage="Nenhum usuário encontrado."
      />
    </div>
  )
}

