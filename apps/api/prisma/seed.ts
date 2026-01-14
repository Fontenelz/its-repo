import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...')

  // Limpar dados existentes (opcional - comentar se não quiser limpar)
  // console.log('🧹 Limpando dados existentes...')
  // await prisma.telaModelo.deleteMany()
  // await prisma.tela.deleteMany()
  // await prisma.modelo.deleteMany()
  // await prisma.menu.deleteMany()
  // await prisma.base.deleteMany()
  // await prisma.programa.deleteMany()
  // await prisma.usersHasPracas.deleteMany()
  // await prisma.praca.deleteMany()
  // await prisma.cidade.deleteMany()
  // await prisma.estado.deleteMany()
  // await prisma.user.deleteMany()
  // await prisma.permissionProfile.deleteMany()
  // await prisma.permission.deleteMany()
  // await prisma.profile.deleteMany()

  // 1. Criar Profiles (Perfis)
  console.log('👥 Criando perfis...')
  const adminProfile = await prisma.profile.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: 'Administrador',
      description: 'Perfil com acesso total ao sistema',
    },
  })

  const editorProfile = await prisma.profile.upsert({
    where: { id: 2 },
    update: {},
    create: {
      id: 2,
      name: 'Editor',
      description: 'Perfil para edição de conteúdo',
    },
  })

  const viewerProfile = await prisma.profile.upsert({
    where: { id: 3 },
    update: {},
    create: {
      id: 3,
      name: 'Visualizador',
      description: 'Perfil apenas para visualização',
    },
  })

  // 2. Criar Permissions (Permissões)
  console.log('🔐 Criando permissões...')
  const permissions = [
    { name: 'Gerenciar Usuários', slug: 'manage-users', description: 'Pode criar, editar e excluir usuários' },
    { name: 'Gerenciar Telas', slug: 'manage-telas', description: 'Pode criar, editar e excluir telas' },
    { name: 'Gerenciar Modelos', slug: 'manage-modelos', description: 'Pode criar, editar e excluir modelos' },
    { name: 'Gerenciar Programas', slug: 'manage-programas', description: 'Pode criar, editar e excluir programas' },
    { name: 'Visualizar Dashboard', slug: 'view-dashboard', description: 'Pode visualizar o dashboard' },
    { name: 'Ativar Telas', slug: 'activate-telas', description: 'Pode ativar e desativar telas' },
  ]

  const createdPermissions = []
  for (const perm of permissions) {
    const permission = await prisma.permission.upsert({
      where: { slug: perm.slug },
      update: {},
      create: perm,
    })
    createdPermissions.push(permission)
  }

  // 3. Associar Permissions aos Profiles
  console.log('🔗 Associando permissões aos perfis...')
  
  // Admin tem todas as permissões
  for (const permission of createdPermissions) {
    await prisma.permissionProfile.upsert({
      where: {
        permissionId_profileId: {
          permissionId: permission.id,
          profileId: adminProfile.id,
        },
      },
      update: {},
      create: {
        permissionId: permission.id,
        profileId: adminProfile.id,
      },
    })
  }

  // Editor tem algumas permissões
  const editorPermissions = createdPermissions.filter(p => 
    ['manage-telas', 'manage-modelos', 'view-dashboard', 'activate-telas'].includes(p.slug)
  )
  for (const permission of editorPermissions) {
    await prisma.permissionProfile.upsert({
      where: {
        permissionId_profileId: {
          permissionId: permission.id,
          profileId: editorProfile.id,
        },
      },
      update: {},
      create: {
        permissionId: permission.id,
        profileId: editorProfile.id,
      },
    })
  }

  // Viewer tem apenas visualização
  const viewerPermission = createdPermissions.find(p => p.slug === 'view-dashboard')
  if (viewerPermission) {
    await prisma.permissionProfile.upsert({
      where: {
        permissionId_profileId: {
          permissionId: viewerPermission.id,
          profileId: viewerProfile.id,
        },
      },
      update: {},
      create: {
        permissionId: viewerPermission.id,
        profileId: viewerProfile.id,
      },
    })
  }

  // 4. Criar Estados e Cidades
  console.log('🗺️  Criando estados e cidades...')
  const estados = [
    { nome: 'São Paulo', uf: 'SP', cidades: ['São Paulo', 'Campinas', 'Santos', 'Ribeirão Preto'] },
    { nome: 'Rio de Janeiro', uf: 'RJ', cidades: ['Rio de Janeiro', 'Niterói', 'Campos dos Goytacazes'] },
    { nome: 'Minas Gerais', uf: 'MG', cidades: ['Belo Horizonte', 'Uberlândia', 'Contagem'] },
  ]

  for (const estadoData of estados) {
    const estado = await prisma.estado.upsert({
      where: { uf: estadoData.uf },
      update: {},
      create: {
        nome: estadoData.nome,
        uf: estadoData.uf,
      },
    })

    for (const cidadeNome of estadoData.cidades) {
      // Verificar se a cidade já existe
      const cidadeExistente = await prisma.cidade.findFirst({
        where: {
          nome: cidadeNome,
          estadoId: estado.id,
        },
      })

      if (!cidadeExistente) {
        await prisma.cidade.create({
          data: {
            nome: cidadeNome,
            estadoId: estado.id,
          },
        })
      }
    }
  }

  // 5. Criar Praças
  console.log('🏢 Criando praças...')
  const saoPaulo = await prisma.cidade.findFirst({ where: { nome: 'São Paulo' } })
  const rioDeJaneiro = await prisma.cidade.findFirst({ where: { nome: 'Rio de Janeiro' } })
  
  if (saoPaulo) {
    await prisma.praca.upsert({
      where: { id: 1 },
      update: {},
      create: {
        id: 1,
        nome: 'Praça São Paulo Centro',
        cidadeId: saoPaulo.id,
      },
    })
  }

  if (rioDeJaneiro) {
    await prisma.praca.upsert({
      where: { id: 2 },
      update: {},
      create: {
        id: 2,
        nome: 'Praça Rio de Janeiro',
        cidadeId: rioDeJaneiro.id,
      },
    })
  }

  // 6. Criar Usuário Admin
  console.log('👤 Criando usuário administrador...')
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@its.com' },
    update: {},
    create: {
      name: 'Administrador',
      email: 'admin@its.com',
      password: hashedPassword,
      profileId: adminProfile.id,
    },
  })

  console.log('✅ Usuário admin criado:')
  console.log('   Email: admin@its.com')
  console.log('   Senha: admin123')
  console.log('   ⚠️  ALTERE A SENHA APÓS O PRIMEIRO LOGIN!')

  // 7. Criar Programas
  console.log('📺 Criando programas...')
  const programa1 = await prisma.programa.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      nome: 'Programa Principal',
      nomeAbreviado: 'PP',
      status: 1,
    },
  })

  const programa2 = await prisma.programa.upsert({
    where: { id: 2 },
    update: {},
    create: {
      id: 2,
      nome: 'Programa Secundário',
      nomeAbreviado: 'PS',
      status: 1,
    },
  })

  // 8. Criar Bases
  console.log('📐 Criando bases...')
  await prisma.base.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      nome: 'Base Esquerda',
      programaId: programa1.id,
      alinhamento: 'left',
    },
  })

  await prisma.base.upsert({
    where: { id: 2 },
    update: {},
    create: {
      id: 2,
      nome: 'Base Direita',
      programaId: programa1.id,
      alinhamento: 'right',
    },
  })

  await prisma.base.upsert({
    where: { id: 3 },
    update: {},
    create: {
      id: 3,
      nome: 'Base Centro',
      programaId: programa1.id,
      alinhamento: 'center',
    },
  })

  // 9. Criar Menus
  console.log('📋 Criando menus...')
  const menus = [
    { nome: 'Texto', slug: 'texto' },
    { nome: 'Previsão do Tempo', slug: 'previsao-tempo' },
    { nome: 'Redes Sociais', slug: 'redes-sociais' },
    { nome: 'Gráficos', slug: 'graficos' },
    { nome: 'i-Frame', slug: 'iframe' },
    { nome: 'Internet', slug: 'internet' },
  ]

  for (const menuData of menus) {
    await prisma.menu.upsert({
      where: { slug: menuData.slug },
      update: {},
      create: menuData,
    })
  }

  // 10. Criar Modelos
  console.log('🎨 Criando modelos...')
  const menuTexto = await prisma.menu.findFirst({ where: { slug: 'texto' } })
  const menuTempo = await prisma.menu.findFirst({ where: { slug: 'previsao-tempo' } })
  const menuSocial = await prisma.menu.findFirst({ where: { slug: 'redes-sociais' } })

  if (menuTexto) {
    await prisma.modelo.upsert({
      where: { id: 1 },
      update: {},
      create: {
        id: 1,
        menuId: menuTexto.id,
        nome: 'Editor de Texto Simples',
        slug: 'editor-texto-simples',
        esquema: JSON.stringify({
          tipo: 'texto',
          campos: ['titulo', 'conteudo'],
        }),
      },
    })
  }

  if (menuTempo) {
    await prisma.modelo.upsert({
      where: { id: 2 },
      update: {},
      create: {
        id: 2,
        menuId: menuTempo.id,
        nome: 'Previsão do Tempo - Cidade',
        slug: 'previsao-tempo-cidade',
        esquema: JSON.stringify({
          tipo: 'tempo',
          campos: ['cidade', 'temperatura', 'icone'],
        }),
      },
    })
  }

  if (menuSocial) {
    await prisma.modelo.upsert({
      where: { id: 3 },
      update: {},
      create: {
        id: 3,
        menuId: menuSocial.id,
        nome: 'Lista de Redes Sociais',
        slug: 'social-lista',
        esquema: JSON.stringify({
          tipo: 'social',
          campos: ['texto', 'usuario', 'midia'],
        }),
      },
    })
  }

  console.log('✅ Seed concluído com sucesso!')
}

main()
  .catch((e) => {
    console.error('❌ Erro ao executar seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

