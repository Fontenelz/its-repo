/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Configuração para Docker (standalone output)
  output: 'standalone',
  images: {
    domains: ['localhost', 'its.mirante.com.br'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
    // Permitir imagens não otimizadas para arquivos locais de upload
    unoptimized: process.env.NODE_ENV === 'development',
  },
  // Configuração para upload de arquivos grandes
  serverRuntimeConfig: {
    maxFileSize: '50mb',
  },
  // Variáveis de ambiente públicas
  env: {
    APP_URL: process.env.APP_URL || 'http://localhost:3000',
  },
  // Headers de segurança
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig

