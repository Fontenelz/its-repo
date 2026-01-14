'use client'

import { useEffect, useState } from 'react'

interface TelaData {
  programa: {
    id: number
    nome: string
    nomeAbreviado: string | null
    midia: {
      poster: string
      video: string | null
    }
  }
  itens: Array<{
    id: number
    slug: string
    midia: string
    modelos: Array<{
      id: number
      menu_id: number
      dados: any
    }>
  }>
}

export default function TelaPage() {
  const [telaData, setTelaData] = useState<TelaData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchTelaData()
  }, [])

  const fetchTelaData = async () => {
    try {
      const response = await fetch('/api/tela')
      if (!response.ok) {
        throw new Error('Erro ao carregar tela')
      }
      const data = await response.json()
      setTelaData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-white text-xl">Carregando...</div>
      </div>
    )
  }

  if (error || !telaData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-white text-xl">Erro ao carregar tela</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">{telaData.programa.nome}</h1>
        
        {telaData.itens.map((item) => (
          <div key={item.id} className="mb-8">
            <h2 className="text-xl font-semibold mb-2">{item.slug}</h2>
            {item.midia && (
              <video
                src={item.midia}
                autoPlay
                loop
                muted
                className="w-full max-w-4xl"
              />
            )}
            {item.modelos.map((modelo) => (
              <div key={modelo.id} className="mt-4 p-4 bg-gray-900 rounded">
                <pre className="text-sm overflow-auto">
                  {JSON.stringify(modelo.dados, null, 2)}
                </pre>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

