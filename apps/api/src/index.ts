import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import configRoutes from './routes/config/index.js'
import telaRoutes from './routes/tela/index.js'
import socialRoutes from './routes/social/index.js'
import midiasRoutes from './routes/midias.js'
import modelosRoutes from './routes/modelos.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/config', configRoutes)
app.use('/api/tela', telaRoutes)
app.use('/api/social', socialRoutes)
app.use('/api/midias', midiasRoutes)
app.use('/api/modelos', modelosRoutes)

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on port ${PORT}`)
})

