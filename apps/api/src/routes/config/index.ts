import express from 'express'
import { authenticateToken } from '../../middleware/auth.js'
import usuariosRoutes from './usuarios.js'
import perfisRoutes from './perfis.js'
import permissoesRoutes from './permissoes.js'
import pracasRoutes from './pracas.js'
import modelosRoutes from './modelos.js'
import cidadesRoutes from './cidades.js'
import basesRoutes from './bases.js'
import programasRoutes from './programas.js'
import menusRoutes from './menus.js'
import estadosRoutes from './estados.js'

const router = express.Router()

// All config routes require authentication
router.use(authenticateToken)

router.use('/usuarios', usuariosRoutes)
router.use('/perfis', perfisRoutes)
router.use('/permissoes', permissoesRoutes)
router.use('/pracas', pracasRoutes)
router.use('/modelos', modelosRoutes)
router.use('/cidades', cidadesRoutes)
router.use('/bases', basesRoutes)
router.use('/programas', programasRoutes)
router.use('/menus', menusRoutes)
router.use('/estados', estadosRoutes)

export default router

