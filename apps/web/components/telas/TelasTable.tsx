'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { DataTable, Column, Action } from '@/components/ui/data-table'
import { Eye, Edit, Trash2, Filter, Plus, Calendar } from 'lucide-react'

interface Tela {
  id: number
  programa: {
    id: number
    nome: string
    nomeAbreviado: string | null
  }
  usuario: {
    id: number
    name: string
    email: string
  }
  dataExibicao: Date | string
  ativa: number
  preview: number
}

interface TelasTableProps {
  initialTelas: Tela[]
}

export default function TelasTable({ initialTelas }: TelasTableProps) {
  const router = useRouter()
  const [telas, setTelas] = useState<Tela[]>(initialTelas)
  const [filtroPrograma, setFiltroPrograma] = useState('Todos')
  const [filtroData, setFiltroData] = useState('')

  const handleToggleAtiva = async (id: number, currentStatus: number) => {
    try {
      const url = currentStatus === 1 
        ? `/api/tela/${id}/desativar`
        : `/api/tela/${id}/ativar`
      
      const response = await fetch(url, {
        method: 'POST',
      })

      if (response.ok) {
        setTelas(telas.map(tela => 
          tela.id === id 
            ? { ...tela, ativa: currentStatus === 1 ? 0 : 1 }
            : tela
        ))
        router.refresh()
      }
    } catch (error) {
      console.error('Error toggling tela:', error)
      alert('Erro ao alterar status da tela')
    }
  }

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`/api/tela/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setTelas(telas.filter(tela => tela.id !== id))
        router.refresh()
      } else {
        alert('Erro ao excluir tela')
      }
    } catch (error) {
      console.error('Error deleting tela:', error)
      alert('Erro ao excluir tela')
    }
  }

  const formatDate = (dateString: string | Date) => {
    const date = typeof dateString === 'string' ? new Date(dateString) : dateString
    return date.toLocaleDateString('pt-BR')
  }

  // Filtrar telas baseado nos filtros
  const filteredTelas = telas.filter(tela => {
    if (filtroPrograma !== 'Todos' && tela.programa.nome !== filtroPrograma) {
      return false
    }
    if (filtroData) {
      const telaDate = new Date(tela.dataExibicao).toISOString().split('T')[0]
      if (telaDate !== filtroData) {
        return false
      }
    }
    return true
  })

  const programasUnicos = Array.from(new Set(telas.map(t => t.programa.nome)))

  // Definir colunas para o DataTable
  const columns: Column<Tela>[] = [
    {
      id: 'id',
      header: '#',
      accessor: 'id',
      width: '100px',
      className: 'font-medium',
    },
    {
      id: 'programa',
      header: 'Programa',
      accessor: (row) => row.programa.nome,
    },
    {
      id: 'dataExibicao',
      header: 'Data Exibição',
      cell: (row) => formatDate(row.dataExibicao),
    },
    {
      id: 'usuario',
      header: 'Usuário',
      accessor: (row) => row.usuario.name,
    },
    {
      id: 'modelos',
      header: 'Modelos',
      cell: (row) => (
        <Button
          variant="outline"
          size="sm"
          className="bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100"
          onClick={(e) => {
            e.stopPropagation()
            router.push(`/dashboard/telas/${row.id}/modelos`)
          }}
        >
          <Eye className="w-4 h-4 mr-1" />
          Visualizar
        </Button>
      ),
    },
    {
      id: 'ativa',
      header: 'Ativa',
      className: 'text-center',
      cell: (row) => (
        <div className="flex justify-center">
          <Switch
            checked={row.ativa === 1}
            onCheckedChange={(e) => {
              e.stopPropagation()
              handleToggleAtiva(row.id, row.ativa)
            }}
          />
        </div>
      ),
    },
  ]

  // Definir ações para o DataTable
  const actions: Action<Tela>[] = [
    {
      icon: <Edit className="w-4 h-4" />,
      onClick: (row) => router.push(`/dashboard/telas/${row.id}`),
      className: 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100',
    },
    {
      icon: <Trash2 className="w-4 h-4" />,
      onClick: (row) => handleDelete(row.id),
      confirmMessage: 'Tem certeza que deseja excluir esta tela?',
      className: 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100',
    },
  ]

  return (
    <>
      {/* Filtros */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center gap-4 flex-wrap">
        <Select value={filtroPrograma} onValueChange={setFiltroPrograma}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Todos" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Todos">Todos</SelectItem>
            {programasUnicos.map((programa) => (
              <SelectItem key={programa} value={programa}>
                {programa}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          <Input
            type="date"
            value={filtroData}
            onChange={(e) => setFiltroData(e.target.value)}
            className="pl-10 w-[200px]"
            placeholder="Data de exibição"
          />
        </div>

        <Button 
          onClick={() => setFiltroData('')} 
          variant="outline"
          className="border-blue-300 text-blue-600 hover:bg-blue-50"
        >
          <Filter className="w-4 h-4 mr-2" />
          Filtrar
        </Button>

        <div className="flex-1" />

        <Link href="/dashboard/telas/nova">
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Adicionar Tela
          </Button>
        </Link>
      </div>

      {/* Tabela usando DataTable reutilizável */}
      <DataTable
        data={filteredTelas}
        columns={columns}
        actions={actions}
        actionsColumnHeader="Ação"
        emptyMessage="Nenhuma tela encontrada."
      />

      {/* Botão Adicionar Tela (abaixo da tabela) */}
      {filteredTelas.length > 0 && (
        <div className="flex justify-center">
          <Link href="/dashboard/telas/nova">
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Tela
            </Button>
          </Link>
        </div>
      )}
    </>
  )
}
