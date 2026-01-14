'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { apiClient } from '@/lib/api'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function UsuariosPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [usuarios, setUsuarios] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
      return
    }

    if (status === 'authenticated') {
      loadUsuarios()
    }
  }, [status, router])

  const loadUsuarios = async () => {
    try {
      const data = await apiClient.getUsuarios()
      setUsuarios(data.sort((a: any, b: any) => a.name.localeCompare(b.name)))
    } catch (error) {
      console.error('Error loading usuarios:', error)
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
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Usuários</h1>
          <p className="text-gray-600 mt-2">Gerencie os usuários do sistema</p>
        </div>
        <Link href="/dashboard/usuarios/novo">
          <Button>Novo Usuário</Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {usuarios.map((usuario) => (
          <Card key={usuario.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{usuario.name}</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">{usuario.email}</p>
                  <p className="text-sm text-gray-600">
                    Perfil: {usuario.profile.name}
                  </p>
                </div>
                <Link href={`/dashboard/usuarios/${usuario.id}`}>
                  <Button variant="outline" size="sm">Editar</Button>
                </Link>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {usuarios.length === 0 && (
        <Card>
          <CardContent className="py-10 text-center">
            <p className="text-gray-500">Nenhum usuário cadastrado.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

