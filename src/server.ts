import express from 'express'
import router from './router'

// Instancia de express
const server = express()

// Leer datos del formulario
server.use(express.json())

server.use('/api/products', router)

server.get('/api', (req, res) => {
  res.json({msg: "Desde API"})
})

export default server