export interface Product {
  id: string | number
  name: string
  price: number
  stock_quantity: number
  deleted_at?: string | null
}

export interface PaginatedResponse<T> {
  data: T[]
  page: number
  limit: number
  total: number
  totalPages: number
  hasNextPage: boolean
  hasPrevPage: boolean
}
