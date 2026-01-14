'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface SafeImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
  fallback?: string
  onError?: () => void
}

/**
 * Componente de imagem seguro que trata erros de carregamento
 * Tenta carregar a imagem e mostra um fallback em caso de erro
 */
export function SafeImage({
  src,
  alt,
  width = 100,
  height = 100,
  className,
  fallback = '/assets/default-image.png',
  onError,
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState(src)
  const [hasError, setHasError] = useState(false)

  const handleError = () => {
    if (imgSrc !== fallback) {
      setImgSrc(fallback)
      setHasError(true)
      onError?.()
    }
  }

  // Se houver erro e não houver fallback válido, mostrar placeholder
  if (hasError && imgSrc === fallback) {
    return (
      <div
        className={cn(
          'flex items-center justify-center bg-gray-100 text-gray-400',
          className
        )}
        style={{ width, height }}
      >
        <span className="text-xs text-center p-2">Imagem não encontrada</span>
      </div>
    )
  }

  return (
    <Image
      src={imgSrc}
      alt={alt}
      width={width}
      height={height}
      className={className}
      onError={handleError}
      unoptimized={src.startsWith('/assets/uploads/')} // Desabilitar otimização para uploads locais
    />
  )
}

