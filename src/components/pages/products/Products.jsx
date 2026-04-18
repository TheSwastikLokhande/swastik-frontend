import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllProducts, getAllCategories } from '../../../api/productApi'
import { addToCart } from '../../../api/cartApi'
import { useAuth } from '../../../context/AuthContext'

export default function Products() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [loading, setLoading] = useState(true)
  const [addingId, setAddingId] = useState(null)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          getAllProducts(),
          getAllCategories(),
        ])
        setProducts(prodRes.data)
        setCategories(catRes.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const handleAddToCart = async (productId) => {
    if (!user) {
      navigate('/login')
      return
    }
    setAddingId(productId)
    try {
      await addToCart({ productId, quantity: 1 })
      alert('Added to cart!')
    } catch (err) {
      alert('Failed to add to cart')
    } finally {
      setAddingId(null)
    }
  }

  const filtered = selectedCategory === 'all'
    ? products
    : products.filter(
        (p) => p.categoryName === selectedCategory
      )

  if (loading) {
    return (
      <div className="flex justify-center items-center
                      min-h-64">
        <p className="text-gray-500">Loading products...</p>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Products
      </h1>

      <div className="flex gap-2 flex-wrap mb-8">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-1.5 rounded-full text-sm
                      font-medium border transition-colors
                      ${selectedCategory === 'all'
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'
                      }`}>
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.name)}
            className={`px-4 py-1.5 rounded-full text-sm
                        font-medium border transition-colors
                        ${selectedCategory === cat.name
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'
                        }`}>
            {cat.name}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-gray-500 text-center py-16">
          No products found
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2
                        lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <div key={product.id}
              className="bg-white border border-gray-200
                         rounded-xl p-4 hover:shadow-md
                         transition-shadow">
              <div className="bg-gray-100 rounded-lg h-40
                              flex items-center justify-center
                              mb-4">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="h-full w-full object-cover
                               rounded-lg"
                  />
                ) : (
                  <span className="text-gray-400 text-sm">
                    No image
                  </span>
                )}
              </div>

              <span className="text-xs font-medium text-blue-600
                               bg-blue-50 px-2 py-0.5 rounded-full">
                {product.categoryName}
              </span>

              <h3 className="font-semibold text-gray-800 mt-2
                             text-sm leading-tight">
                {product.name}
              </h3>

              <p className="text-xs text-gray-500 mt-1
                            line-clamp-2">
                {product.description}
              </p>

              <div className="flex items-center justify-between
                              mt-4">
                <span className="text-lg font-bold text-gray-800">
                  ₹{product.price.toLocaleString()}
                </span>
                <span className="text-xs text-gray-400">
                  Stock: {product.stock}
                </span>
              </div>

              <button
                onClick={() => handleAddToCart(product.id)}
                disabled={addingId === product.id}
                className="w-full mt-3 bg-blue-600 text-white
                           py-2 rounded-lg text-sm font-medium
                           hover:bg-blue-700 disabled:opacity-50
                           transition-colors">
                {addingId === product.id
                  ? 'Adding...'
                  : 'Add to cart'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}