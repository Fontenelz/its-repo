'use client'

interface InternetProps {
  dados: {
    modelo: string
    form: {
      itens?: string[]
      base?: string
      [key: string]: any
    }
  }
}

export default function Internet({ dados }: InternetProps) {
  const itens = dados.form.itens || []
  const isG1 = dados.modelo === 'internet-g1'
  const isGE = dados.modelo === 'internet-ge'

  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="text-lg font-semibold mb-4">
        {isG1 ? 'G1' : isGE ? 'GE' : 'Internet'}
      </h3>
      {dados.form.base && (
        <img
          src={dados.form.base}
          alt="Base"
          className="w-full mb-4 rounded"
        />
      )}
      {itens.length > 0 ? (
        <div className="space-y-2">
          {itens.map((item, index) => (
            <div key={index} className="p-2 bg-gray-50 rounded">
              {typeof item === 'string' && item.startsWith('http') ? (
                <a
                  href={item}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {item}
                </a>
              ) : (
                <p>{item}</p>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">Nenhum conteúdo disponível</p>
      )}
    </div>
  )
}

