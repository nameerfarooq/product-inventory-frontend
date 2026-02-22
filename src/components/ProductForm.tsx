import React, { useEffect, useState } from 'react'
import { Product } from '../types'

type Props = {
  initial?: Partial<Product>
  onCancel: () => void
  onSave: (payload: { name: string; price: number; stock_quantity: number }) => void
}

export default function ProductForm({ initial, onCancel, onSave }: Props) {
  const [name, setName] = useState(initial?.name || '')
  const [price, setPrice] = useState(initial?.price ?? 0)
  const [stock, setStock] = useState(initial?.stock_quantity ?? 0)
  const [errors, setErrors] = useState<string[]>([])

  useEffect(() => {
    setName(initial?.name || '')
    setPrice(initial?.price ?? 0)
    setStock(initial?.stock_quantity ?? 0)
  }, [initial])

  function validate() {
    const e: string[] = []
    if (!name.trim()) e.push('Name is required')
    if (!(price > 0)) e.push('Price must be a positive number')
    if (!Number.isInteger(stock) || stock < 0) e.push('Stock must be an integer ≥ 0')
    setErrors(e)
    return e.length === 0
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    onSave({ name: name.trim(), price: Number(price), stock_quantity: Number(stock) })
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {errors.length > 0 && (
        <div className="bg-red-50 text-red-700 p-2 rounded">
          {errors.map((er) => (
            <div key={er}>{er}</div>
          ))}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium">Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full rounded border p-2" />
      </div>

      <div>
        <label className="block text-sm font-medium">Price</label>
        <input type="number" step="0.01" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="mt-1 block w-full rounded border p-2" />
      </div>

      <div>
        <label className="block text-sm font-medium">Stock Quantity</label>
        <input type="number" value={stock} onChange={(e) => setStock(Number(e.target.value))} className="mt-1 block w-full rounded border p-2" />
      </div>

      <div className="flex gap-2">
        <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">Save</button>
        <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
      </div>
    </form>
  )
}
