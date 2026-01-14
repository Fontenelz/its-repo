'use client'

interface RedesSociaisProps {
  dados: {
    modelo: string
    form: {
      itens?: Array<any>
      [key: string]: any
    }
  }
}

export default function RedesSociais({ dados }: RedesSociaisProps) {
  const itens = dados.form.itens || []
  
  // Se for social-lista-2, itens é um array de arrays
  const isLista2 = Array.isArray(itens[0])
  const colunas = isLista2 ? itens : [itens]

  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="text-lg font-semibold mb-4">Redes Sociais</h3>
      {colunas.length > 0 && colunas[0].length > 0 ? (
        <div className={`grid gap-4 ${isLista2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {colunas.map((coluna, colIndex) => (
            <div key={colIndex} className="space-y-2">
              {coluna.map((item: any, index: number) => (
                <div key={index} className="p-3 bg-gray-50 rounded border">
                  {item.usuario_foto && (
                    <img
                      src={item.usuario_foto}
                      alt={item.usuario_nome}
                      className="w-10 h-10 rounded-full inline-block mr-2"
                    />
                  )}
                  <div className="inline-block">
                    <p className="font-semibold text-sm">{item.usuario_nome}</p>
                    <p className="text-sm text-gray-600">{item.texto}</p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">Nenhuma mensagem social disponível</p>
      )}
    </div>
  )
}

