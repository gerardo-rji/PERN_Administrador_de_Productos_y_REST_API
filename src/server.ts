import express from 'express'
import colors from 'colors'
import router from './router'
import db from './config/db'

// Conectar a base de datos
async function connectDB() {
  try {
    await db.authenticate()
    await db.sync()
    console.log(colors.green('Conexión exitosa a la DB'))
  } catch (error) {
    console.log(error)
    console.log(colors.red.bold('Hubo un error al conectar a la DB'))
  }
}

connectDB()

// Instancia de express
const server = express()

// Leer datos del formulario
server.use(express.json())

server.use('/api/products', router)

export default server