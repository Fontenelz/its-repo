'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import UsuariosTable from '@/components/configuracoes/UsuariosTable'
import PerfisTable from '@/components/configuracoes/PerfisTable'
import PermissoesTable from '@/components/configuracoes/PermissoesTable'
import PracasTable from '@/components/configuracoes/PracasTable'
import ModelosTable from '@/components/configuracoes/ModelosTable'
import CidadesTable from '@/components/configuracoes/CidadesTable'
import BasesTable from '@/components/configuracoes/BasesTable'
import ProgramasTable from '@/components/configuracoes/ProgramasTable'

export default function ConfiguracoesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Configurações</h1>
        <p className="text-gray-600 mt-2">Gerencie as configurações do sistema</p>
      </div>

      <Tabs defaultValue="usuarios" className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 bg-white rounded-lg mb-4">
          <TabsTrigger value="usuarios">Usuários</TabsTrigger>
          <TabsTrigger value="perfis">Perfis</TabsTrigger>
          <TabsTrigger value="permissoes">Permissões</TabsTrigger>
          <TabsTrigger value="pracas">Praças</TabsTrigger>
          <TabsTrigger value="modelos">Modelos</TabsTrigger>
          <TabsTrigger value="cidades">Cidades</TabsTrigger>
          <TabsTrigger value="bases">Bases</TabsTrigger>
          <TabsTrigger value="programas">Programas</TabsTrigger>
        </TabsList>

        <TabsContent value="usuarios">
          <UsuariosTable />
        </TabsContent>

        <TabsContent value="perfis">
          <PerfisTable />
        </TabsContent>

        <TabsContent value="permissoes">
          <PermissoesTable />
        </TabsContent>

        <TabsContent value="pracas">
          <PracasTable />
        </TabsContent>

        <TabsContent value="modelos">
          <ModelosTable />
        </TabsContent>

        <TabsContent value="cidades">
          <CidadesTable />
        </TabsContent>

        <TabsContent value="bases">
          <BasesTable />
        </TabsContent>

        <TabsContent value="programas">
          <ProgramasTable />
        </TabsContent>
      </Tabs>
    </div>
  )
}
