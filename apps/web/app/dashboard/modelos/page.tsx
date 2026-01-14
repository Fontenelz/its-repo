'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { apiClient } from '@/lib/api'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function ModelosPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [modelos, setModelos] = useState<any[]>([])
  const [menus, setMenus] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
      return
    }

    if (status === 'authenticated') {
      loadData()
    }
  }, [status, router])

  const loadData = async () => {
    try {
      const [modelosData, menusData] = await Promise.all([
        apiClient.getModelos(),
        apiClient.getMenus(),
      ])
      setModelos(modelosData)
      setMenus(menusData)
    } catch (error) {
      console.error('Error loading data:', error)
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
        <h1 className="text-3xl font-bold">Modelos</h1>
        <p className="text-gray-600 mt-2">Gerencie os modelos de exibição</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {modelos.map((modelo) => (
          <Card key={modelo.id}>
            <CardHeader>
              <CardTitle className="text-lg">{modelo.nome || `Modelo #${modelo.id}`}</CardTitle>
              <p className="text-sm text-gray-600">Menu: {modelo.menu.nome}</p>
              {modelo.slug && (
                <p className="text-sm text-gray-600">Slug: {modelo.slug}</p>
              )}
            </CardHeader>
            <CardContent>
              <Link href={`/dashboard/modelos/${modelo.id}`}>
                <Button variant="outline" size="sm" className="w-full">
                  Editar
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {modelos.length === 0 && (
        <Card>
          <CardContent className="py-10 text-center">
            <p className="text-gray-500">Nenhum modelo cadastrado.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

