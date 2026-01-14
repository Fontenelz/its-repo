const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

export class ApiClient {
  private baseUrl: string
  private token: string | null = null

  constructor(baseUrl: string = API_URL) {
    this.baseUrl = baseUrl
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('token')
      // Try to get token from NextAuth session
      if (!this.token && typeof window !== 'undefined') {
        // This will be set by the auth callback
        const sessionToken = sessionStorage.getItem('token')
        if (sessionToken) {
          this.token = sessionToken
        }
      }
    }
  }

  setToken(token: string | null) {
    this.token = token
    if (typeof window !== 'undefined') {
      if (token) {
        localStorage.setItem('token', token)
        sessionStorage.setItem('token', token)
      } else {
        localStorage.removeItem('token')
        sessionStorage.removeItem('token')
      }
    }
  }

  async getTokenFromSession() {
    // Try to get token from NextAuth session
    if (typeof window !== 'undefined') {
      try {
        const { getSession } = await import('next-auth/react')
        const session = await getSession()
        if (session && (session as any).accessToken) {
          this.setToken((session as any).accessToken)
          return (session as any).accessToken
        }
      } catch (error) {
        // Ignore errors
      }
    }
    return this.token
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`
    
    // Try to get token from session if not already set
    const token = await this.getTokenFromSession()
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    }

    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    const response = await fetch(url, {
      ...options,
      headers,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Erro desconhecido' }))
      throw new Error(error.error || `HTTP error! status: ${response.status}`)
    }

    return response.json()
  }

  // Auth
  async login(email: string, password: string) {
    const data = await this.request<{ token: string; user: any }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
    this.setToken(data.token)
    return data
  }

  async getMe() {
    return this.request<any>('/api/auth/me')
  }

  // Config routes
  async getModelos() {
    return this.request<any[]>('/api/config/modelos')
  }

  async getModelosDisponiveis() {
    return this.request<any[]>('/api/modelos/disponiveis')
  }

  async getModelo(id: number) {
    return this.request<any>(`/api/config/modelos/${id}`)
  }

  async createModelo(data: any) {
    return this.request<any>('/api/config/modelos', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateModelo(id: number, data: any) {
    return this.request<any>(`/api/config/modelos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteModelo(id: number) {
    return this.request<{ success: boolean }>(`/api/config/modelos/${id}`, {
      method: 'DELETE',
    })
  }

  async getUsuarios() {
    return this.request<any[]>('/api/config/usuarios')
  }

  async getUsuario(id: number) {
    return this.request<any>(`/api/config/usuarios/${id}`)
  }

  async createUsuario(data: any) {
    return this.request<any>('/api/config/usuarios', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateUsuario(id: number, data: any) {
    return this.request<any>(`/api/config/usuarios/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteUsuario(id: number) {
    return this.request<{ success: boolean }>(`/api/config/usuarios/${id}`, {
      method: 'DELETE',
    })
  }

  async getPerfis() {
    return this.request<any[]>('/api/config/perfis')
  }

  async getPermissoes() {
    return this.request<any[]>('/api/config/permissoes')
  }

  async getPracas() {
    return this.request<any[]>('/api/config/pracas')
  }

  async getCidades() {
    return this.request<any[]>('/api/config/cidades')
  }

  async getBases() {
    return this.request<any[]>('/api/config/bases')
  }

  async getProgramas() {
    return this.request<any[]>('/api/config/programas')
  }

  async getMenus() {
    return this.request<any[]>('/api/config/menus')
  }

  async getEstados() {
    return this.request<any[]>('/api/config/estados')
  }

  // Tela routes
  async getTelaAtiva() {
    return this.request<any>('/api/tela')
  }

  async getTelaPreview() {
    return this.request<any>('/api/tela/preview')
  }

  async getTelas() {
    return this.request<any[]>('/api/tela/list')
  }

  async getTela(id: number) {
    return this.request<any>(`/api/tela/${id}`)
  }

  async createTela(data: any) {
    return this.request<any>('/api/tela', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateTela(id: number, data: any) {
    return this.request<any>(`/api/tela/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteTela(id: number) {
    return this.request<{ success: boolean }>(`/api/tela/${id}`, {
      method: 'DELETE',
    })
  }

  async ativarTela(id: number) {
    return this.request<{ success: boolean }>(`/api/tela/${id}/ativar`, {
      method: 'POST',
    })
  }

  async getTelaModelos(id: number) {
    return this.request<any[]>(`/api/tela/${id}/modelos`)
  }

  async addTelaModelo(telaId: number, data: any) {
    return this.request<any>(`/api/tela/${telaId}/modelos`, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // Social routes
  async saveSocialMessages(id: number, messages: any[]) {
    return this.request<{ success: boolean }>('/api/social/save', {
      method: 'POST',
      body: JSON.stringify({ id, messages }),
    })
  }

  // Dashboard stats
  async getDashboardStats() {
    const [telas, telasAtivas, usuarios, modelos] = await Promise.all([
      this.getTelas(),
      this.getTelas().then(telas => telas.filter((t: any) => t.ativa === 1)),
      this.getUsuarios(),
      this.getModelos(),
    ])

    return {
      telasCount: telas.length,
      telasAtivas: telasAtivas.length,
      usuariosCount: usuarios.length,
      modelosCount: modelos.length,
    }
  }
}

export const apiClient = new ApiClient()

