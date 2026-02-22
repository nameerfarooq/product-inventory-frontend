import { Product, PaginatedResponse } from './types'

const API_BASE = (import.meta.env.VITE_API_BASE as string) || 'http://localhost:3000'

export async function getProducts(page = 1, limit = 10, search = ''): Promise<PaginatedResponse<Product>> {
  const q = new URLSearchParams({ page: String(page), limit: String(limit), search })
  const res = await fetch(`${API_BASE}/products?${q.toString()}`)
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || 'Failed to fetch products')
  }
  return res.json()
}

export async function getProduct(id: string | number): Promise<Product> {
  const res = await fetch(`${API_BASE}/products/${id}`)
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || 'Failed to fetch product')
  }
  return res.json()
}

export async function createProduct(payload: Partial<Product>): Promise<Product> {
  const res = await fetch(`${API_BASE}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || 'Failed to create product')
  }
  return res.json()
}

export async function updateProduct(id: string | number, payload: Partial<Product>): Promise<Product> {
  const res = await fetch(`${API_BASE}/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || 'Failed to update product')
  }
  return res.json()
}

export async function deleteProduct(id: string | number): Promise<void> {
  const res = await fetch(`${API_BASE}/products/${id}`, { method: 'DELETE' })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || 'Failed to delete')
  }
}

export async function restoreProduct(id: string | number): Promise<void> {
  const res = await fetch(`${API_BASE}/products/${id}/restore`, { method: 'PATCH' })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || 'Failed to restore')
  }
}
