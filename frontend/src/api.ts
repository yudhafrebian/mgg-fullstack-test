import axios from 'axios'

export type Product = {
  id: number
  title: string
  vendor?: string
  handle?: string
  price?: number
  imageUrl?: string
}

export type ProductFormData = Omit<Product, 'id'>

type Page<T> = {
  content: T[]
  totalPages: number
}

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api',
})

export const api = {
  async list(params: { page?: number; size?: number; q?: string }) {
    const res = await client.get<Page<Product>>('/products', { params })
    return res.data
  },
  async get(id: number) {
    const res = await client.get<Product>(`/products/${id}`)
    return res.data
  },
  async create(data: ProductFormData) {
    const res = await client.post<Product>('/products', data)
    return res.data
  },
  async update(id: number, data: ProductFormData) {
    const res = await client.put<Product>(`/products/${id}`, data)
    return res.data
  },
  async remove(id: number) {
    await client.delete(`/products/${id}`)
  },
}


