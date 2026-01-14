'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface ModelImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
  useNextImage?: boolean
}

/**
 * Componente para exibir imagens de modelos
 * Por padrão usa tag img para evitar problemas com Next.js Image em modo standalone
 * Pode usar Next.js Image se useNextImage=true
 */
export function ModelImage({ 
  src, 
  alt, 
  width = 100, 
  height = 100, 
  className,
  useNextImage = false 
}: ModelImageProps) {
  const [hasError, setHasError] = useState(false)
  const [useFallback, setUseFallback] = useState(!useNextImage)

  // Se o caminho não começar com /, adicionar /assets
  // Se já começar com /assets, usar como está
  let imageSrc = src
  if (!src.startsWith('/')) {
    imageSrc = `/assets/${src}`
  } else if (!src.startsWith('/assets') && !src.startsWith('/_next')) {
    // Se começar com / mas não for /assets ou /_next, assumir que é /assets/uploads
    if (src.startsWith('/uploads')) {
      imageSrc = `/assets${src}`
    } else {
      imageSrc = `/assets/uploads/${src.replace(/^\//, '')}`
    }
  }

  if (useFallback || hasError) {
    return (
      <img
        src={imageSrc}
        alt={alt}
        width={width}
        height={height}
        className={cn('object-contain', className)}
        onError={() => {
          if (!hasError) {
            console.error(`Erro ao carregar imagem: ${imageSrc}`)
            setHasError(true)
          }
        }}
        onLoad={() => setHasError(false)}
      />
    )
  }

  return (
    <Image
      src={imageSrc}
      alt={alt}
      width={width}
      height={height}
      className={className}
      unoptimized
      onError={() => {
        console.warn(`Next Image falhou, usando fallback para: ${imageSrc}`)
        setUseFallback(true)
      }}
    />
  )
}

