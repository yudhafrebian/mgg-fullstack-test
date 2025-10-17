import { useState } from 'react'
import { Product, ProductFormData } from '../api'

export function ProductForm({ initial, onSubmit, onCancel }: {
  initial: Product
  onSubmit: (data: ProductFormData) => void | Promise<void>
  onCancel: () => void
}) {
  const [form, setForm] = useState<ProductFormData>({
    title: initial.title ?? '',
    vendor: initial.vendor ?? '',
    handle: initial.handle ?? '',
    price: initial.price ?? 0,
    imageUrl: initial.imageUrl ?? '',
  })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <label className="block text-sm mb-1">Title</label>
        <input className="w-full border rounded px-3 py-2" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm mb-1">Vendor</label>
          <input className="w-full border rounded px-3 py-2" value={form.vendor} onChange={e => setForm({ ...form, vendor: e.target.value })} />
        </div>
        <div>
          <label className="block text-sm mb-1">Handle</label>
          <input className="w-full border rounded px-3 py-2" value={form.handle} onChange={e => setForm({ ...form, handle: e.target.value })} />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm mb-1">Price</label>
          <input type="number" step="0.01" className="w-full border rounded px-3 py-2" value={form.price ?? 0} onChange={e => setForm({ ...form, price: Number(e.target.value) })} />
        </div>
        <div>
          <label className="block text-sm mb-1">Image URL</label>
          <input className="w-full border rounded px-3 py-2" value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })} />
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" className="px-4 py-2 border rounded" onClick={onCancel}>Cancel</button>
        <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white">Save</button>
      </div>
    </form>
  )
}


