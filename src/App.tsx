import React, { useEffect, useState } from 'react'
import { Product, PaginatedResponse } from './types'
import { getProducts, createProduct, updateProduct, deleteProduct } from './api'
import ProductTable from './components/ProductTable'
import ProductForm from './components/ProductForm'
import Loader from './components/Loader'
import toast, { Toaster } from 'react-hot-toast'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [limit] = useState(6)
  const [pagination, setPagination] = useState<PaginatedResponse<Product> | null>(null)

  async function load() {
    setLoading(true)
    try {
      const resp = await getProducts(page, limit, search)
      setProducts(resp.data || [])
      setPagination(resp)
    } catch (e) {
      console.error(e)
      toast.error('Failed to load products. Check API base URL.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const t = setTimeout(() => {
      load()
    }, 300)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, page])

  async function handleSave(payload: { name: string; price: number; stock_quantity: number }) {
    try {
      if (editing) {
        await updateProduct(editing.id, payload)
        setEditing(null)
      } else {
        await createProduct(payload)
      }
      setShowForm(false)
      toast.success('Saved successfully')
      load()
    } catch (err) {
      console.error(err)
      toast.error('Save failed')
    }
  }

  async function handleDelete(id: string | number) {
    if (!confirm('Delete this product?')) return
    try {
      await deleteProduct(id)
      toast.success('Deleted')
      load()
    } catch (err) {
      console.error(err)
      toast.error('Delete failed')
    }
  }

  function handleEdit(p: Product) {
    setEditing(p)
    setShowForm(true)
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center flex-wrap gap-5 justify-between mb-6">
          <h1 className="text-2xl font-bold">Product Inventory</h1>
          <div className="flex items-center gap-3 flex-wrap">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name..."
              className="px-3 py-2 rounded border w-56"
            />
            <button
              onClick={() => {
                setEditing(null)
                setShowForm(true)
              }}
              className="px-4 py-2 bg-indigo-600 text-white rounded"
            >
              Add Product
            </button>
          </div>
        </header>

        {showForm && (
          <div className="mb-6 bg-white p-4 rounded shadow">
            <h2 className="text-lg font-semibold mb-2">{editing ? 'Edit Product' : 'Add Product'}</h2>
            <ProductForm initial={editing ?? undefined} onCancel={() => setShowForm(false)} onSave={handleSave} />
          </div>
        )}

        <section>
          {loading ? (
            <Loader />
          ) : products.length === 0 ? (
            <div className="bg-white p-6 rounded shadow text-center text-gray-600">No products available.</div>
          ) : (
            <ProductTable products={products} onEdit={handleEdit} onDelete={handleDelete} />
          )}
        </section>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            {pagination ? (
              <>
                Page {pagination.page} / {pagination.totalPages} — {pagination.total} items
              </>
            ) : (
              <></>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              className="px-3 py-1 rounded border disabled:opacity-50"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={!pagination || !pagination.hasPrevPage || page <= 1}
            >
              Prev
            </button>
            <button
              className="px-3 py-1 rounded border disabled:opacity-50"
              onClick={() => setPage((p) => p + 1)}
              disabled={!pagination || !pagination.hasNextPage || (pagination.totalPages !== undefined && page >= pagination.totalPages)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
      <Toaster />
    </div>
  )
}
