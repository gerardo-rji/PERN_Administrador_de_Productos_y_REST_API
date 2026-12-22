import request from 'supertest';
import server from '../../server'
import db from '../../config/db'

beforeAll(async () => {
  await db.authenticate()
  await db.sync()
})

afterAll(async () => {
  await db.close()
})

describe('POST api/products', () => {
  it("should display validation errors", async () => {
    const response = await request(server).post('/api/products').send({})

    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('errors')
    expect(response.body.errors).toHaveLength(4)

    expect(response.status).not.toBe(404)
    expect(response.body.errors).not.toHaveLength(2)
  })

  it("should validate that the price is greater than 0", async () => {
    const response = await request(server).post('/api/products').send({
      name: "Monitor Curvo - Testing",
      price: 0
    })

    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('errors')
    expect(response.body.errors).toHaveLength(1)

    expect(response.status).not.toBe(404)
    expect(response.body.errors).not.toHaveLength(2)
  })

  it("should validate that the price is number and greater than 0", async () => {
    const response = await request(server).post('/api/products').send({
      name: "Monitor Curvo - Testing",
      price: "Hola"
    })

    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('errors')
    expect(response.body.errors).toHaveLength(2)

    expect(response.status).not.toBe(404)
    expect(response.body.errors).not.toHaveLength(4)
  })

  it("should create a new product", async () => {
    const response = await request(server).post('/api/products').send({
      name: "Mouse - Testing",
      price: 50
    })

    expect(response.status).toBe(201)
    expect(response.body).toHaveProperty('data')

    expect(response.status).not.toBe(404)
    expect(response.status).not.toBe(200)
    expect(response.body).not.toHaveProperty('errors')
  })
})