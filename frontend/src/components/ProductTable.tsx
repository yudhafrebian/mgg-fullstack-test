import { Product } from '../api'

export function ProductTable({ products, loading, onEdit, onRequestDelete }: {
  products: Product[]
  loading: boolean
  onEdit: (p: Product) => void
  onRequestDelete: (id: number) => void
}) {
  return (
    <div className="bg-white rounded shadow overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vendor</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Handle</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
            <th className="px-4 py-2"></th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {loading && (
            <tr><td className="px-4 py-6 text-center" colSpan={6}>Loading...</td></tr>
          )}
          {!loading && products.length === 0 && (
            <tr><td className="px-4 py-6 text-center" colSpan={6}>No products</td></tr>
          )}
          {!loading && products.map(p => (
            <tr key={p.id} className="hover:bg-gray-50">
              <td className="px-4 py-2">
                {p.imageUrl ? <img src={p.imageUrl} alt="" className="h-12 w-12 object-cover rounded" /> : <div className="h-12 w-12 bg-gray-200 rounded" />}
              </td>
              <td className="px-4 py-2">{p.title}</td>
              <td className="px-4 py-2">{p.vendor}</td>
              <td className="px-4 py-2">{p.handle}</td>
              <td className="px-4 py-2">{p.price ?? ''}</td>
              <td className="px-4 py-2 text-right space-x-2">
                <button className="px-3 py-1 border rounded" onClick={() => onEdit(p)}>Edit</button>
                <button className="px-3 py-1 border rounded text-red-600" onClick={() => onRequestDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}


