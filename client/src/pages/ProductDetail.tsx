import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  MinusIcon,
  PlusIcon,
  CheckIcon,
  PrinterIcon,
  TruckIcon,
  ShieldCheckIcon,
  ChevronRightIcon,
  ArrowLeftIcon,
} from 'lucide-react'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [product, setProduct] = useState(null)

  // Mock product database - in a real app, this would come from an API
  const productDatabase = {
    1: {
      id: 1,
      name: 'Amida HP W1360A Toner',
      brand: 'Amida',
      color: 'Black',
      technology: 'HP',
      pageYield: '1,100',
      compatibility: ['HP LJ M211', 'HP M236'],
      price: 89.99,
      stock: 15,
      description:
        'Premium black toner cartridge designed for HP LaserJet printers, offering exceptional print quality and reliability.',
      features: [
        'High-quality print output',
        'Easy installation',
        '1,100 page yield',
        'Compatible with multiple HP models',
        'ISO 9001 certified',
        'RoHS compliant',
      ],
      specifications: {
        Brand: 'Amida',
        Model: 'W1360A',
        Color: 'Black',
        'Print Technology': 'Laser',
        'Page Yield': '1,100 pages',
        Warranty: '12 months',
        'Package Contents': '1x Toner Cartridge',
        Certification: 'ISO 9001, RoHS',
      },
      images: [
        'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=500',
        'https://images.unsplash.com/photo-1563199284-752b7b17578a?auto=format&fit=crop&q=80&w=500',
        'https://images.unsplash.com/photo-1625961332771-3f40b0e2bdcf?auto=format&fit=crop&q=80&w=500',
        'https://images.unsplash.com/photo-1601342630314-8427c38bf5e6?auto=format&fit=crop&q=80&w=500',
      ],
    },
    2: {
      id: 2,
      name: 'Amida Canon 057H Toner',
      brand: 'Amida',
      color: 'Black',
      technology: 'Canon',
      pageYield: '10,000',
      compatibility: ['Canon LBP228', 'Canon MF449x'],
      price: 99.99,
      stock: 12,
      description:
        'High-yield black toner cartridge designed for Canon printers, delivering professional-quality prints with exceptional reliability.',
      features: [
        'High-yield capacity',
        'Professional print quality',
        '10,000 page yield',
        'Easy installation',
        'ISO 9001 certified',
        'Environmentally friendly',
      ],
      specifications: {
        Brand: 'Amida',
        Model: '057H',
        Color: 'Black',
        'Print Technology': 'Laser',
        'Page Yield': '10,000 pages',
        Warranty: '12 months',
        'Package Contents': '1x Toner Cartridge',
        Certification: 'ISO 9001, RoHS',
      },
      images: [
        'https://images.unsplash.com/photo-1602776228359-c2d3f3c79c4b?auto=format&fit=crop&q=80&w=500',
        'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=500',
        'https://images.unsplash.com/photo-1563199284-752b7b17578a?auto=format&fit=crop&q=80&w=500',
        'https://images.unsplash.com/photo-1625961332771-3f40b0e2bdcf?auto=format&fit=crop&q=80&w=500',
      ],
    },
    3: {
      id: 3,
      name: 'Amida Brother TN-2480 Toner',
      brand: 'Amida',
      color: 'Black',
      technology: 'Brother',
      pageYield: '3,000',
      compatibility: ['Brother HL-L2375DW'],
      price: 79.99,
      stock: 8,
      description:
        'Compatible black toner cartridge for Brother printers, providing crisp text and graphics with reliable performance.',
      features: [
        'Sharp text quality',
        'Reliable performance',
        '3,000 page yield',
        'Easy installation',
        'Cost-effective printing',
        'Quality guaranteed',
      ],
      specifications: {
        Brand: 'Amida',
        Model: 'TN-2480',
        Color: 'Black',
        'Print Technology': 'Laser',
        'Page Yield': '3,000 pages',
        Warranty: '12 months',
        'Package Contents': '1x Toner Cartridge',
        Certification: 'ISO 9001, RoHS',
      },
      images: [
        'https://images.unsplash.com/photo-1563199284-752b7b17578a?auto=format&fit=crop&q=80&w=500',
        'https://images.unsplash.com/photo-1602776228359-c2d3f3c79c4b?auto=format&fit=crop&q=80&w=500',
        'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=500',
        'https://images.unsplash.com/photo-1625961332771-3f40b0e2bdcf?auto=format&fit=crop&q=80&w=500',
      ],
    },
    4: {
      id: 4,
      name: 'Amida HP 932XL Ink Cartridge',
      brand: 'Amida',
      color: 'Black',
      technology: 'HP',
      pageYield: '1,000',
      compatibility: ['HP OfficeJet 7110', 'HP 7610'],
      price: 29.99,
      stock: 20,
      description:
        'High-capacity black ink cartridge for HP OfficeJet printers, delivering sharp text and vivid graphics.',
      features: [
        'High-capacity ink',
        'Sharp text printing',
        '1,000 page yield',
        'Quick-dry ink formula',
        'Fade-resistant prints',
        'Easy installation',
      ],
      specifications: {
        Brand: 'Amida',
        Model: '932XL',
        Color: 'Black',
        'Print Technology': 'Inkjet',
        'Page Yield': '1,000 pages',
        Warranty: '12 months',
        'Package Contents': '1x Ink Cartridge',
        Certification: 'ISO 9001, RoHS',
      },
      images: [
        'https://images.unsplash.com/photo-1625961332771-3f40b0e2bdcf?auto=format&fit=crop&q=80&w=500',
        'https://images.unsplash.com/photo-1563199284-752b7b17578a?auto=format&fit=crop&q=80&w=500',
        'https://images.unsplash.com/photo-1602776228359-c2d3f3c79c4b?auto=format&fit=crop&q=80&w=500',
        'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=500',
      ],
    },
    5: {
      id: 5,
      name: 'Amida Maintenance Kit',
      brand: 'Amida',
      color: 'N/A',
      technology: 'Universal',
      pageYield: '150,000',
      compatibility: ['Multiple Models'],
      price: 149.99,
      stock: 5,
      description:
        'Comprehensive printer maintenance kit including rollers, pads, and essential components to keep your printer running smoothly.',
      features: [
        'Complete maintenance solution',
        'Premium quality components',
        '150,000 page capacity',
        'Easy installation guide',
        'Extends printer life',
        'Professional grade parts',
      ],
      specifications: {
        Brand: 'Amida',
        Model: 'Universal Kit',
        Color: 'N/A',
        'Print Technology': 'Universal',
        'Page Yield': '150,000 pages',
        Warranty: '6 months',
        'Package Contents': 'Rollers, Pads, Installation Guide',
        Certification: 'ISO 9001, RoHS',
      },
      images: [
        'https://images.unsplash.com/photo-1601342630314-8427c38bf5e6?auto=format&fit=crop&q=80&w=500',
        'https://images.unsplash.com/photo-1625961332771-3f40b0e2bdcf?auto=format&fit=crop&q=80&w=500',
        'https://images.unsplash.com/photo-1563199284-752b7b17578a?auto=format&fit=crop&q=80&w=500',
        'https://images.unsplash.com/photo-1602776228359-c2d3f3c79c4b?auto=format&fit=crop&q=80&w=500',
      ],
    },
  }

  useEffect(() => {
    const productId = parseInt(id)
    const foundProduct = productDatabase[productId]
    setProduct(foundProduct || null)
    
    // Reset image selection when product changes
    setSelectedImage(0)
    setQuantity(1)
  }, [id])

  const incrementQuantity = () => {
    if (product && quantity < product.stock) {
      setQuantity(quantity + 1)
    }
  }

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }

  const handleAddToCart = () => {
    console.log(`Added ${quantity} of product ${id} to cart`)
    // Add to cart logic here
  }

  const handleBackToShop = () => {
    navigate('/shop')
  }

  // Loading state or product not found
  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
          <button
            onClick={handleBackToShop}
            className="bg-blue-600 text-white px-6 py-3 rounded-sm hover:bg-blue-700 transition-colors flex items-center gap-2 mx-auto"
          >
            <ArrowLeftIcon className="w-5 h-5" />
            Back to Shop
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <button
            onClick={handleBackToShop}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
            Back to Shop
          </button>

          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm mb-8">
            <a href="/" className="text-gray-600 hover:text-blue-600">
              Home
            </a>
            <ChevronRightIcon className="w-4 h-4 text-gray-400" />
            <a href="/shop" className="text-gray-600 hover:text-blue-600">
              Shop
            </a>
            <ChevronRightIcon className="w-4 h-4 text-gray-400" />
            <span className="text-gray-900">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="aspect-square bg-white rounded-lg overflow-hidden">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-contain p-8"
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square bg-white rounded-lg p-2 border-2 ${selectedImage === index ? 'border-blue-600' : 'border-transparent'}`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h1>
                <p className="text-gray-600">{product.description}</p>
              </div>

              {/* Price and Add to Cart */}
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-3xl font-bold text-gray-900">
                    ${product.price}
                  </span>
                  <span className="text-green-600 flex items-center">
                    <CheckIcon className="w-5 h-5 mr-1" />
                    {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                  </span>
                </div>
                <div className="space-y-4">
                  {/* Quantity Selector */}
                  <div className="flex items-center space-x-4">
                    <span className="text-gray-700">Quantity:</span>
                    <div className="flex items-center border rounded-sm">
                      <button
                        onClick={decrementQuantity}
                        className="p-2 hover:bg-gray-100 disabled:opacity-50"
                        disabled={quantity <= 1}
                      >
                        <MinusIcon className="w-4 h-4" />
                      </button>
                      <span className="px-4 py-2 border-x">{quantity}</span>
                      <button
                        onClick={incrementQuantity}
                        className="p-2 hover:bg-gray-100 disabled:opacity-50"
                        disabled={quantity >= product.stock}
                      >
                        <PlusIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  {/* Add to Cart Button */}
                  <button 
                    onClick={handleAddToCart}
                    className="w-full bg-blue-600 text-white py-3 rounded-sm hover:bg-blue-700 transition-colors disabled:bg-gray-400"
                    disabled={product.stock === 0}
                  >
                    {product.stock === 0 ? 'Out of Stock' : `Add to Cart - $${(product.price * quantity).toFixed(2)}`}
                  </button>
                  {/* Shipping Info */}
                  <div className="pt-4 space-y-3 border-t">
                    <div className="flex items-center text-gray-600">
                      <TruckIcon className="w-5 h-5 mr-2" />
                      Free shipping on orders over $50
                    </div>
                    <div className="flex items-center text-gray-600">
                      <ShieldCheckIcon className="w-5 h-5 mr-2" />
                      {product.specifications.Warranty} warranty
                    </div>
                  </div>
                </div>
              </div>

              {/* Specifications */}
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2 className="text-xl font-semibold mb-4">Specifications</h2>
                <div className="space-y-4">
                  {Object.entries(product.specifications).map(
                    ([key, value]) => (
                      <div key={key} className="grid grid-cols-2 gap-4">
                        <span className="text-gray-600">{key}</span>
                        <span className="text-gray-900">{value}</span>
                      </div>
                    ),
                  )}
                </div>
              </div>

              {/* Features */}
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2 className="text-xl font-semibold mb-4">Key Features</h2>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <CheckIcon className="w-5 h-5 mr-2 text-green-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Compatibility */}
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2 className="text-xl font-semibold mb-4">
                  Printer Compatibility
                </h2>
                <div className="space-y-2">
                  {product.compatibility.map((printer, index) => (
                    <div
                      key={index}
                      className="flex items-center text-gray-600"
                    >
                      <PrinterIcon className="w-5 h-5 mr-2" />
                      {printer}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default ProductDetail