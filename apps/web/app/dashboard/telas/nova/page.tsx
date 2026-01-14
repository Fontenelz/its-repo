'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { apiClient } from '@/lib/api'
import TelaForm from '@/components/telas/TelaForm'

export default function NovaTelaPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [programas, setProgramas] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
      return
    }

    if (status === 'authenticated') {
      loadProgramas()
    }
  }, [status, router])

  const loadProgramas = async () => {
    try {
      const data = await apiClient.getProgramas()
      setProgramas(data.filter((p: any) => p.status === 1))
    } catch (error) {
      console.error('Error loading programas:', error)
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
      <div>
        <h1 className="text-3xl font-bold">Nova Tela</h1>
        <p className="text-gray-600 mt-2">Crie uma nova tela de exibição</p>
      </div>

      <TelaForm programas={programas} />
    </div>
  )
}

