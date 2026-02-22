import React from 'react'
import { Product } from '../types'

type Props = {
  products: Product[]
  onEdit: (p: Product) => void
  onDelete: (id: string | number) => void
}

export default function ProductTable({ products, onEdit, onDelete }: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {products?.map((p) => (
        <div key={p.id} className="bg-white p-4 rounded shadow">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">{p.name}</h3>
            <div className="text-sm text-gray-500">#{p.id}</div>
          </div>
          <div className="mt-2 text-lg font-medium">${p?.price}</div>
          <div className="mt-1 text-sm text-gray-600">Stock: {p.stock_quantity}</div>
          <div className="mt-4 flex gap-2">
            <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={() => onEdit(p)}>Edit</button>
            <button className="px-3 py-1 bg-red-600 text-white rounded" onClick={() => onDelete(p.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}
