"use client"
import { useState, useEffect, useCallback, useRef } from "react"
import Image from "next/image"
import { Search } from "lucide-react"
import { useRouter } from "next/navigation"

interface Product {
  id: number
  name: string
  description: string
  shortDescription: string
  price: number
  stockQuantity: number
  brand: string
  sku: string | null
  categories: Array<{
    id: number
    name: string
    description: string | null
    startedDate: string | null
    imageUrl: string | null
    products: Product[]
    brand: boolean
  }>
  createdAt: string
  updatedAt: string | null
  imageUrl: string
  galleryUrls: string[]
  discountPrice: number
  allowCustomerReview: boolean
  backOrdersAllowed: boolean
  featured: boolean
  inStock: boolean
  soldIndividually: boolean
  published: boolean
  taxStatus: boolean
  visibilityInCatalog: boolean
}

export default function ProductCatalog() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const [totalPages, setTotalPages] = useState(0)

  // Refs for intersection observer
  const loadMoreTriggerRef = useRef<HTMLDivElement>(null)
  const isLoadingRef = useRef(false)
  const observerRef = useRef<IntersectionObserver | null>(null)

  // Filter products function with useCallback to prevent dependency issues
  const filterProducts = useCallback(() => {
    if (!searchTerm.trim()) {
      setFilteredProducts(products)
      return
    }

    const filtered = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.categories.some((cat) => cat.name.toLowerCase().includes(searchTerm.toLowerCase()))

      return matchesSearch
    })

    filtered.sort((a, b) => a.name.localeCompare(b.name))
    setFilteredProducts(filtered)
  }, [products, searchTerm])

  // Load more products function with useCallback
  const loadMoreProducts = useCallback(async () => {
    // Prevent multiple simultaneous requests
    if (isLoadingRef.current || loadingMore || !hasMore) {
      return
    }

    const nextPage = currentPage + 1
    console.log(`🔄 Loading page ${nextPage}...`)

    try {
      setLoadingMore(true)
      isLoadingRef.current = true

      // Add a small delay to make loading feel more natural
      await new Promise((resolve) => setTimeout(resolve, 300))

      const response = await fetch(
        `https://shop.creative.lk/api/products/filter?minPrice=0.00&maxPrice=999000.00&brand=PNY&page=${nextPage}&size=10`,
      )

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      const newProducts = data.content || []

      console.log(`✅ Loaded page ${nextPage}: ${newProducts.length} products`)

      if (newProducts.length > 0) {
        // Add new products to existing ones
        setProducts((prevProducts) => {
          const existingIds = new Set(prevProducts.map((p) => p.id))
          const uniqueNewProducts = newProducts.filter((p: { id: number }) => !existingIds.has(p.id))
          const updatedProducts = [...prevProducts, ...uniqueNewProducts]
          console.log(`📈 Total products now: ${updatedProducts.length}`)
          return updatedProducts
        })

        setCurrentPage(nextPage)

        // Check if there are more pages
        const hasMorePages = data.totalPages ? nextPage + 1 < data.totalPages : newProducts.length === 10
        setHasMore(hasMorePages)
        console.log(`📊 Next page would be: ${nextPage + 1}, Has more: ${hasMorePages}`)
      } else {
        // No more products available
        setHasMore(false)
        console.log("🏁 No more products available")
      }
    } catch (error) {
      console.error("❌ Error loading more products:", error)
    } finally {
      setLoadingMore(false)
      isLoadingRef.current = false
    }
  }, [currentPage, loadingMore, hasMore])

  // Initial load
  useEffect(() => {
    loadInitialProducts()
  }, [])

  // Filter products when search term changes - now includes filterProducts dependency
  useEffect(() => {
    filterProducts()
  }, [filterProducts])

  // Intersection Observer for more precise loading trigger - now includes loadMoreProducts dependency
  useEffect(() => {
    if (!loadMoreTriggerRef.current || !hasMore) return

    // Disconnect previous observer
    if (observerRef.current) {
      observerRef.current.disconnect()
    }

    // Create new intersection observer
    observerRef.current = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        // Only load more when the trigger element is visible and we're not already loading
        if (entry.isIntersecting && !isLoadingRef.current && !loadingMore && hasMore) {
          console.log("Trigger element visible - loading more products")
          loadMoreProducts()
        }
      },
      {
        // Trigger when 50% of the trigger element is visible
        threshold: 0.5,
        // Add some margin to trigger slightly before the element is fully visible
        rootMargin: "100px",
      },
    )

    observerRef.current.observe(loadMoreTriggerRef.current)

    // Cleanup
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [hasMore, loadingMore, filteredProducts.length, loadMoreProducts])

  const loadInitialProducts = async () => {
    try {
      setLoading(true)
      isLoadingRef.current = true
      console.log("Loading initial products (page 0)")

      const response = await fetch(
        `https://shop.creative.lk/api/products/filter?minPrice=0.00&maxPrice=999000.00&brand=PNY&page=0&size=10`,
      )

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      const newProducts = data.content || []

      console.log(`✅ Loaded page 0: ${newProducts.length} products`)

      setProducts(newProducts)
      setCurrentPage(0)
      setTotalPages(data.totalPages || 0)

      // Check if there are more pages available
      const hasMorePages = data.totalPages ? 1 < data.totalPages : newProducts.length === 10
      setHasMore(hasMorePages)

      console.log(`📊 Total pages available: ${data.totalPages}, Has more: ${hasMorePages}`)
    } catch (error) {
      console.error("❌ Error loading initial products:", error)
    } finally {
      setLoading(false)
      isLoadingRef.current = false
    }
  }

  // const formatPrice = (price: number) => {
  //   return price > 0 ? `Rs. ${price.toLocaleString()}` : "Contact for Price"
  // }

  const navigateToDetails = (id: number) => () => {
    router.push(`/products/${id}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading products...</p>
          <p className="text-gray-500 text-sm mt-2">Please wait while we fetch the latest products</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 mt-20">
      {/* Header with Search */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="text-sm text-gray-600 flex items-center gap-2">
              <span>Showing {filteredProducts.length} products</span>
              {totalPages > 0 && (
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                  Page {currentPage + 1} of {totalPages}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Section Header */}
      <div className="text-start mb-16 px-6 p-8 md:px-10 lg:px-20">
        <h2 className="text-4xl md:text-5xl font-bold text-black text-center md:text-left">AUDIO SERIES</h2>
        <p className="text-lg  text-gray-600 mt-6 text-justify md:text-left">
          Immerse yourself in crystal-clear sound with Havit&apos;s Audio Series. From powerful Bluetooth speakers to
          high-fidelity headphones and true wireless earbuds, experience seamless audio whether you&apos;re at home,
          outdoors, or on the go.
        </p>
      </div>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-8 lg:gap-16 gap-y-12">
              {filteredProducts.map((product, index) => (
                <div
                  key={`${product.id}-${index}`}
                  className="bg-white rounded-xl shadow-sm  transition-all duration-300 overflow-hidden group cursor-pointer border border-gray-100 hover:border-blue-200"
                  onClick={navigateToDetails(product.id)}
                >
                  {/* Product Image */}
                  <div className="relative h-48 bg-gray-50 overflow-hidden">
                    {product.imageUrl ? (
                      <Image
                        src={product.imageUrl || "/placeholder.svg"}
                        alt={product.name}
                        unoptimized
                        fill
                        className="object-contain group-hover:scale-115 transition-transform duration-700"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = "none"
                          const parent = target.parentElement
                          if (parent && !parent.querySelector(".fallback-placeholder")) {
                            const fallback = document.createElement("div")
                            fallback.className =
                              "fallback-placeholder absolute inset-0 flex items-center justify-center bg-gray-50"
                            fallback.innerHTML =
                              '<div class="text-gray-400 text-center"><div class="text-3xl mb-2">📦</div><div class="text-sm font-medium">No Image</div></div>'
                            parent.appendChild(fallback)
                          }
                        }}
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
                        <div className="text-gray-400 text-center">
                          <div className="text-3xl mb-2">📦</div>
                          <div className="text-sm font-medium">No Image</div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-3 line-clamp-2  transition-colors leading-tight">
                      {product.name}
                    </h3>

                    {/* Categories */}
                    {product.categories.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {product.categories.slice(0, 2).map((category) => (
                          <span key={category.id} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                            {category.name}
                          </span>
                        ))}
                        {product.categories.length > 2 && (
                          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                            +{product.categories.length - 2}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Price and Stock */}
                    {/*<div className="flex items-center justify-between mt-8">*/}
                    {/*  <div>*/}
                    {/*    <span className="text-lg font-bold text-gray-900">{formatPrice(product.price)}</span>*/}
                    {/*    {product.discountPrice > 0 && (*/}
                    {/*      <span className="text-md text-gray-500 line-through ml-2">*/}
                    {/*        Rs. {product.discountPrice.toLocaleString()}*/}
                    {/*      </span>*/}
                    {/*    )}*/}
                    {/*  </div>*/}
                    {/*  <div className="text-xs">*/}
                    {/*    {product.inStock ? (*/}
                    {/*      <span className="text-green-700 bg-green-100 px-2 py-1 rounded-full font-medium">*/}
                    {/*        In Stock*/}
                    {/*      </span>*/}
                    {/*    ) : (*/}
                    {/*      <span className="text-red-700 bg-red-100 px-2 py-1 rounded-full font-medium">*/}
                    {/*        Out of Stock*/}
                    {/*      </span>*/}
                    {/*    )}*/}
                    {/*  </div>*/}
                    {/*</div>*/}
                  </div>
                </div>
              ))}
            </div>

            {/* Loading Trigger Element  */}
            {hasMore && (
              <div ref={loadMoreTriggerRef} className="flex flex-col items-center justify-center py-12 mt-8">
                {loadingMore ? (
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600 font-medium">Loading more products...</p>
                    <p className="text-gray-500 text-sm mt-1">Getting page {currentPage + 1}</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <div className="w-6 h-6 bg-gray-300 rounded-full animate-pulse"></div>
                    </div>
                    <p className="text-gray-500 text-sm">Scroll to load more products</p>
                  </div>
                )}
              </div>
            )}

            {/* End of Catalog */}
            {!hasMore && !loadingMore && (
              <div className="text-center py-12 mt-8">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-3 max-w-4/5 mx-auto border border-blue-100">
                  <p className="text-gray-700 font-semibold text-lg mb-2">You&apos;ve seen it all!</p>
                  <p className="text-gray-600 text-sm">
                    Browsed through {filteredProducts.length} products across {currentPage + 1} pages
                  </p>
                </div>
              </div>
            )}
          </>
        ) : (
          /* No Products Found */
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="bg-gray-100 rounded-full p-8 w-32 h-32 mx-auto mb-6 flex items-center justify-center">
                <Search className="h-16 w-16 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">No products found</h3>
              <p className="text-gray-600 mb-6">We couldn&apos;t find any products matching your search criteria.</p>
              <button
                onClick={() => setSearchTerm("")}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Clear Search
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
