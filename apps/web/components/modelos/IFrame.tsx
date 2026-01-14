'use client'

interface IFrameProps {
  dados: {
    modelo: string
    form: {
      itens?: string[]
      [key: string]: any
    }
  }
}

export default function IFrame({ dados }: IFrameProps) {
  const urls = dados.form.itens || []

  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="text-lg font-semibold mb-4">i-Frame</h3>
      {urls.length > 0 ? (
        <div className="space-y-4">
          {urls.map((url, index) => (
            <iframe
              key={index}
              src={url}
              className="w-full h-96 border rounded"
              title={`iFrame ${index + 1}`}
            />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">Nenhum i-Frame configurado</p>
      )}
    </div>
  )
}

