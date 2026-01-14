'use client'

interface PrevisaoTempoProps {
  dados: {
    modelo: string
    form: {
      itens?: Array<{
        cidade?: string
        temperatura?: string
        icone?: string
        midia?: string
        [key: string]: any
      }>
      [key: string]: any
    }
  }
}

export default function PrevisaoTempo({ dados }: PrevisaoTempoProps) {
  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="text-lg font-semibold mb-4">Previsão do Tempo</h3>
      {dados.form.itens && dados.form.itens.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {dados.form.itens.map((item, index) => (
            <div key={index} className="text-center">
              {item.midia && (
                <video
                  src={item.midia}
                  autoPlay
                  loop
                  muted
                  className="w-full h-24 object-cover rounded"
                />
              )}
              {item.cidade && (
                <p className="mt-2 font-semibold">{item.cidade}</p>
              )}
              {item.temperatura && (
                <p className="text-sm text-gray-600">{item.temperatura}°C</p>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">Nenhuma previsão disponível</p>
      )}
    </div>
  )
}

