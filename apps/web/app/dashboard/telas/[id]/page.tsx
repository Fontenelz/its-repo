'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter, useParams } from 'next/navigation'
import { apiClient } from '@/lib/api'
import TelaForm from '@/components/telas/TelaForm'

export default function EditarTelaPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const params = useParams()
  const [tela, setTela] = useState<any>(null)
  const [programas, setProgramas] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
      return
    }

    if (status === 'authenticated') {
      loadData()
    }
  }, [status, router, params])

  const loadData = async () => {
    try {
      const id = parseInt(params.id as string)
      const [telaData, programasData, modelosData] = await Promise.all([
        apiClient.getTela(id),
        apiClient.getProgramas(),
        apiClient.getTelaModelos(id),
      ])
      
      setTela({
        ...telaData,
        modelos: modelosData
      })
      setProgramas(programasData.filter((p: any) => p.status === 1))
    } catch (error) {
      console.error('Error loading data:', error)
      router.push('/dashboard/telas')
    } finally {
      setLoading(false)
    }
  }

  if (status === 'loading' || loading) {
    return <div>Carregando...</div>
  }

  if (!session || !tela) {
    return null
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Editar Tela #{tela.id}</h1>
        <p className="text-gray-600 mt-2">Edite os dados da tela</p>
      </div>

      <TelaForm programas={programas} tela={tela} />
    </div>
  )
}

