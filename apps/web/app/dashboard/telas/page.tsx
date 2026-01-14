'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { apiClient } from '@/lib/api'
import TelasTable from '@/components/telas/TelasTable'

export default function TelasPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [telas, setTelas] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
      return
    }

    if (status === 'authenticated') {
      loadTelas()
    }
  }, [status, router])

  const loadTelas = async () => {
    try {
      const data = await apiClient.getTelas()
      setTelas(data)
    } catch (error) {
      console.error('Error loading telas:', error)
    } finally {
      setLoading(false)
    }
  }

  if (status === 'loading' || loading) {
    return <div>Carregando...</div>
  }

  if (!session) {
    return null
  }

  return (
    <div className="space-y-6">
      {/* Título */}
      <h1 className="text-2xl font-bold text-gray-900">Telas</h1>

      {/* Tabela com filtros */}
      <TelasTable initialTelas={telas} />
    </div>
  )
}
