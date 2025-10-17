import { useEffect, useMemo, useState } from 'react'
import { Product, ProductFormData, api } from './api'
import { ProductTable } from './components/ProductTable'
import { ProductForm } from './components/ProductForm'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [page, setPage] = useState(0)
  const [size, setSize] = useState(10)
  const [totalPages, setTotalPages] = useState(0)
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [confirmId, setConfirmId] = useState<number | null>(null)

  const fetchData = async () => {
    setLoading(true)
    try {
      const res = await api.list({ page, size, q: query })
      setProducts(res.content)
      setTotalPages(res.totalPages)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, size, query])

  const onCreate = async (data: ProductFormData) => {
    await api.create(data)
    setEditing(null)
    fetchData()
  }

  const onUpdate = async (id: number, data: ProductFormData) => {
    await api.update(id, data)
    setEditing(null)
    fetchData()
  }

  const onConfirmDelete = async () => {
    if (confirmId == null) return
    await api.remove(confirmId)
    console.log('delete', confirmId)
    setConfirmId(null)
    fetchData()
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Products</h1>

      <div className="flex flex-wrap gap-2 items-center mb-4">
        <input
          className="border rounded px-3 py-2 w-64"
          placeholder="Search title or vendor"
          value={query}
          onChange={(e) => {
            setPage(0)
            setQuery(e.target.value)
          }}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => setEditing({ id: 0, title: '', vendor: '', handle: '', price: 0, imageUrl: '' })}
        >
          Add Product
        </button>
      </div>

      <ProductTable products={products} loading={loading} onEdit={setEditing} onRequestDelete={setConfirmId} />

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-2">
          <button disabled={page === 0} className="px-3 py-1 border rounded disabled:opacity-50" onClick={() => setPage((p) => Math.max(0, p - 1))}>Prev</button>
          <span className="px-2">Page {page + 1} / {Math.max(1, totalPages)}</span>
          <button disabled={page + 1 >= totalPages} className="px-3 py-1 border rounded disabled:opacity-50" onClick={() => setPage((p) => p + 1)}>Next</button>
        </div>
        <select className="border rounded px-2 py-1" value={size} onChange={(e) => { setPage(0); setSize(Number(e.target.value)) }}>
          {[5,10,20,50].map(n => <option key={n} value={n}>{n} / page</option>)}
        </select>
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded shadow p-6 w-full max-w-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-medium">{editing.id ? 'Edit' : 'Add'} Product</h2>
              <button className="text-gray-500" onClick={() => setEditing(null)}>✕</button>
            </div>
            <ProductForm
              initial={editing}
              onCancel={() => setEditing(null)}
              onSubmit={(data) => editing.id ? onUpdate(editing.id, data) : onCreate(data)}
            />
          </div>
        </div>
      )}

      {confirmId != null && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded shadow p-6 w-full max-w-sm">
            <h2 className="text-lg font-medium mb-3">Delete this product?</h2>
            <p className="text-sm text-gray-600 mb-5">Aksi ini tidak dapat dibatalkan.</p>
            <div className="flex justify-end gap-2">
              <button className="px-4 py-2 border rounded" onClick={() => setConfirmId(null)}>Cancel</button>
              <button className="px-4 py-2 rounded bg-red-600 text-white" onClick={onConfirmDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}


