import { Request, Response  } from "express";
import Product from "../models/Product.model";

export const getProducts = async (req : Request, res : Response) => {
  try {
    const products = await Product.findAll({
      order: [
        ['price', 'DESC']
      ],
      attributes: {exclude: ['createdAt', 'updatedAt']}
    })
    res.json({data: products})
  } catch (error) {
    console.log(error)
    res.status(500).json({error: 'Hubo un error'})
  }
}

export const getProductById = async (req: Request<{ id: string }>, res: Response) => {
  try {
    const { id } = req.params
    const product = await Product.findByPk(id)
    if(!product) {
      return res.status(404).json({error: 'Producto no encontrado'})
    }
    res.json({data: product})
  } catch (error) {
    console.log(error)
    res.status(500).json({error: 'Hubo un error'})
  }
}

export const createProduct = async (req : Request, res : Response) => {
  try {
    const product = await Product.create(req.body)
    res.status(201).json({data: product})
  } catch (error) {
    console.log(error)
    res.status(500).json({error: 'Hubo un error'})
  }

}

export const updateProduct = async (req: Request<{ id: string }>, res: Response) => {
  try {
    const { id } = req.params
    const product = await Product.findByPk(id)
    if(!product) {
      return res.status(404).json({error: 'Producto no encontrado'})
    }
    // Actualizar
    await product.update(req.body)
    await product.save()

    res.json({data: product})
  } catch (error) {
    console.log(error)
    res.status(500).json({error: 'Hubo un error'})
  }
}

export const updateAvailability = async (req: Request<{ id: string }>, res: Response) => {
  try {
    const { id } = req.params
    const product = await Product.findByPk(id)
    if(!product) {
      return res.status(404).json({error: 'Producto no encontrado'})
    }
    // Actualizar disponibilidad
    product.availability = !product.dataValues.availability
    await product.save()

    res.json({data: product})
  } catch (error) {
    console.log(error)
    res.status(500).json({error: 'Hubo un error'})
  }
}

export const deleteProduct = async (req: Request<{ id: string }>, res: Response) => {
  try {
    const { id } = req.params
    const product = await Product.findByPk(id)
    if(!product) {
      return res.status(404).json({error: 'Producto no encontrado'})
    }

    await product.destroy()
    res.json({data: 'Producto Eliminado'})
  } catch (error) {
    console.log(error)
    res.status(500).json({error: 'Hubo un error'})
  }
}