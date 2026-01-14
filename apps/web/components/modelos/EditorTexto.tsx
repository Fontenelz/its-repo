'use client'

interface EditorTextoProps {
  dados: {
    modelo: string
    form: {
      texto?: string
      [key: string]: any
    }
  }
}

export default function EditorTexto({ dados }: EditorTextoProps) {
  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="text-lg font-semibold mb-2">Editor de Texto</h3>
      <div className="prose max-w-none">
        <p>{dados.form.texto || 'Sem texto'}</p>
      </div>
    </div>
  )
}

