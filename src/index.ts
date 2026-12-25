import colors from "colors";
import server from "./server";
import db from "./config/db";

// Conectar a base de datos
export async function connectDB() {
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

const port = process.env.PORT || 4000
server.listen(port, () => {
  console.log(colors.cyan.bold(`Server is running on port ${port}`));
})
