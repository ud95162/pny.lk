import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SearchIcon, SlidersIcon, PrinterIcon, BoxIcon } from 'lucide-react'

interface Product {
  id: number
  name: string
  category: string
  brand: string
  compatibility: string[]
  price: number
  image: string
  description: string
  pageYield: string
}

const Shop = () => {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedBrand, setSelectedBrand] = useState('all')
  
  const products: Product[] = [
    {
      id: 1,
      name: 'HP W1360A Toner Cartridge',
      category: 'toner',
      brand: 'Amida',
      compatibility: ['HP LJ M211', 'HP M236'],
      price: 89.99,
      image:
        'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=500',
      description: 'Premium black toner cartridge with 1,100 page yield',
      pageYield: '1,100 pages',
    },
    {
      id: 2,
      name: 'Canon 057H Toner',
      category: 'toner',
      brand: 'Amida',
      compatibility: ['Canon LBP228', 'Canon MF449x'],
      price: 99.99,
      image:
        'https://images.unsplash.com/photo-1602776228359-c2d3f3c79c4b?auto=format&fit=crop&q=80&w=500',
      description: 'High-yield black toner cartridge for Canon printers',
      pageYield: '10,000 pages',
    },
    {
      id: 3,
      name: 'Brother TN-2480 Toner',
      category: 'toner',
      brand: 'Amida',
      compatibility: ['Brother HL-L2375DW'],
      price: 79.99,
      image:
        'https://images.unsplash.com/photo-1563199284-752b7b17578a?auto=format&fit=crop&q=80&w=500',
      description: 'Compatible black toner for Brother printers',
      pageYield: '3,000 pages',
    },
    {
      id: 4,
      name: 'HP 932XL Ink Cartridge',
      category: 'ink',
      brand: 'Amida',
      compatibility: ['HP OfficeJet 7110', 'HP 7610'],
      price: 29.99,
      image:
        'https://images.unsplash.com/photo-1625961332771-3f40b0e2bdcf?auto=format&fit=crop&q=80&w=500',
      description: 'High-capacity black ink cartridge',
      pageYield: '1,000 pages',
    },
    {
      id: 5,
      name: 'Maintenance Kit',
      category: 'parts',
      brand: 'Amida',
      compatibility: ['Multiple Models'],
      price: 149.99,
      image:
        'https://images.unsplash.com/photo-1601342630314-8427c38bf5e6?auto=format&fit=crop&q=80&w=500',
      description: 'Printer maintenance kit with rollers and pads',
      pageYield: '150,000 pages',
    },
  ]
  
  const categories = [
    {
      id: 'all',
      name: 'All Products',
      icon: BoxIcon,
    },
    {
      id: 'toner',
      name: 'Toner Cartridges',
      icon: PrinterIcon,
    },
    {
      id: 'ink',
      name: 'Ink Cartridges',
      icon: PrinterIcon,
    },
    {
      id: 'parts',
      name: 'Printer Parts',
      icon: PrinterIcon,
    },
  ]
  
  const brands = ['all', 'Amida', 'HP', 'Canon', 'Brother']
  
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory
    const matchesBrand =
      selectedBrand === 'all' || product.brand === selectedBrand
    return matchesSearch && matchesCategory && matchesBrand
  })

  const handleProductClick = (productId: number) => {
    navigate(`/product/${productId}`)
  }

  const handleAddToCart = (e: React.MouseEvent, productId: number) => {
    e.stopPropagation() // Prevent card click when clicking add to cart
    // Add to cart logic here
    console.log(`Added product ${productId} to cart`)
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0">
              Printer Supplies Shop
            </h1>
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full md:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-blue-500"
              />
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>
          <div className="flex flex-col md:flex-row gap-8">
            {/* Filters */}
            <div className="w-full md:w-64 space-y-6">
              {/* Categories */}
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <SlidersIcon className="w-5 h-5" />
                  <h2 className="text-lg font-semibold">Categories</h2>
                </div>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left px-3 py-2 rounded-sm transition-colors flex items-center gap-2 ${selectedCategory === category.id ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}
                    >
                      <category.icon className="w-4 h-4" />
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
              {/* Brands */}
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2 className="text-lg font-semibold mb-4">Brands</h2>
                <div className="space-y-2">
                  {brands.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`w-full text-left px-3 py-2 rounded-sm transition-colors ${selectedBrand === brand ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}
                    >
                      {brand === 'all' ? 'All Brands' : brand}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {/* Products Grid */}
            <div className="flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleProductClick(product.id)}
                    className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="h-48 p-4 bg-gray-50">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        {product.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-2">
                        {product.description}
                      </p>
                      <div className="text-sm text-gray-500 mb-4">
                        <p>Compatibility: {product.compatibility.join(', ')}</p>
                        <p>Page Yield: {product.pageYield}</p>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold text-gray-800">
                          ${product.price}
                        </span>
                        <button 
                          onClick={(e) => handleAddToCart(e, product.id)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-sm hover:bg-blue-700 transition-colors"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Shop