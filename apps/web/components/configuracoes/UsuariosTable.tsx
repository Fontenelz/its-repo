'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { DataTable, Column, Action } from '@/components/ui/data-table'
import { Button } from '@/components/ui/button'
import { Edit, Trash2, Plus, Loader2 } from 'lucide-react'
import { UsuarioModal } from './modals/UsuarioModal'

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

export default function UsuariosTable() {
  const router = useRouter()
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    fetchUsuarios()
  }, [])

  const fetchUsuarios = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/config/usuarios')
      if (response.ok) {
        const data = await response.json()
        setUsuarios(data)
      }
    } catch (error) {
      console.error('Error fetching usuarios:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`/api/config/usuarios/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        setUsuarios(usuarios.filter(u => u.id !== id))
      }
    } catch (error) {
      console.error('Error deleting usuario:', error)
      alert('Erro ao excluir usuário')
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
      onClick: (row) => alert(`Editar usuário ${row.id}`),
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
        <Button 
          className="bg-green-600 hover:bg-green-700"
          onClick={() => setModalOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Novo Usuário
        </Button>
      </div>
      <DataTable
        data={usuarios}
        columns={columns}
        actions={actions}
        loading={loading}
        emptyMessage="Nenhum usuário encontrado."
      />
      <UsuarioModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSuccess={fetchUsuarios}
      />
    </div>
  )
}

