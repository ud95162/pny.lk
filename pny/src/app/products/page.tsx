"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Search, ShoppingCart, Eye, Star, Filter, Grid3X3 } from "lucide-react";
import { useRouter } from "next/navigation";

interface Product {
  id: number;
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  stockQuantity: number;
  brand: string;
  sku: string | null;
  categories: Array<{
    id: number;
    name: string;
    description: string | null;
    startedDate: string | null;
    imageUrl: string | null;
    products: any;
    brand: boolean;
  }>;
  createdAt: string;
  updatedAt: string | null;
  imageUrl: string;
  galleryUrls: string[];
  discountPrice: number;
  allowCustomerReview: boolean;
  backOrdersAllowed: boolean;
  featured: boolean;
  inStock: boolean;
  soldIndividually: boolean;
  published: boolean;
  taxStatus: boolean;
  visibilityInCatalog: boolean;
}

export default function ProductCatalog() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    fetchProducts(0, true);
  }, []);

  useEffect(() => {
    filterAndSortProducts();
  }, [products, searchTerm, selectedCategory, sortBy]);

  // Infinite scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop
        >= document.documentElement.offsetHeight - 5000 && 
        !loadingMore &&
        hasMore
      ) {
        loadMoreProducts();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadingMore, hasMore, currentPage]);

  const fetchProducts = async (page: number, reset: boolean = false) => {
    try {
      if (reset) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }

      const startTime = Date.now();

      const response = await fetch(
        `https://shop.creative.lk/api/products/filter?minPrice=0.00&maxPrice=999000.00&brand=PNY&page=${page}&size=10`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const newProducts = data.content || [];

      // Ensure loading spinner shows for at least 1 second
      const elapsedTime = Date.now() - startTime;
      const remainingTime = Math.max(0, 1000 - elapsedTime);

      await new Promise(resolve => setTimeout(resolve, remainingTime));

      if (reset) {
        setProducts(newProducts);
        setCurrentPage(0);
      } else {
        // Add new products to existing array (progressive loading)
        // Filter out duplicates based on product ID
        setProducts(prevProducts => {
          const existingIds = new Set(prevProducts.map(p => p.id));
          const uniqueNewProducts = newProducts.filter(p => !existingIds.has(p.id));
          return [...prevProducts, ...uniqueNewProducts];
        });
      }

      // Check if there are more products to load
      // If we got fewer products than requested or no unique new products, we've reached the end
      const uniqueNewProducts = reset ? newProducts : newProducts.filter(p => !products.some(existing => existing.id === p.id));
      setHasMore(newProducts.length === 10 && uniqueNewProducts.length > 0);
      
      setLoading(false);
      setLoadingMore(false);
    } catch (error) {
      console.error("Error fetching products:", error);
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const loadMoreProducts = useCallback(() => {
    if (!loadingMore && hasMore) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      fetchProducts(nextPage, false);
    }
  }, [currentPage, loadingMore, hasMore]);

  const filterAndSortProducts = () => {
    // Only filter and sort the currently loaded products (progressive display)
    let filtered = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" ||
        product.categories.some((cat) =>
          cat.name.toLowerCase().includes(selectedCategory.toLowerCase())
        );

      return matchesSearch && matchesCategory;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "name":
          return a.name.localeCompare(b.name);
        case "brand":
          return a.brand.localeCompare(b.brand);
        default:
          return 0;
      }
    });

    setFilteredProducts(filtered);
  };

  const handleImageError = (productId: number) => {
    setImageErrors(prev => new Set([...prev, productId]));
  };

  const formatPrice = (price: number) => {
    return price > 0 ? `Rs. ${price.toLocaleString()}` : "Contact for Price";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const navigateTodetails = (id: number) => () => {
    router.push(`/products/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 mt-20">
      {/* Filters */}
      <div className="bg-white ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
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
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ">
          {filteredProducts.map((product, index) => (
            <div
              key={`${product.id}-${index}`}
              className="bg-white rounded-xl shadow-sm  transition-all duration-300 overflow-hidden group cursor-pointer border border-gray-100"
              onClick={navigateTodetails(product.id)}
            >
              {/* Product Image */}
              <div className="relative h-48 bg-gray-100 overflow-hidden group-hover:scale-125 transition-transform duration-700">
                {product.imageUrl ? (
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    unoptimized
                    fill
                    className="object-contain"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent && !parent.querySelector('.fallback-placeholder')) {
                        const fallback = document.createElement('div');
                        fallback.className = 'fallback-placeholder absolute inset-0 flex items-center justify-center bg-gray-100';
                        fallback.innerHTML = '<div class="text-gray-400 text-center"><div class="text-2xl mb-2">📦</div><div class="text-sm">No Image</div></div>';
                        parent.appendChild(fallback);
                      }
                    }}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                    <div className="text-gray-400 text-center">
                      <div className="text-2xl mb-2">📦</div>
                      <div className="text-sm">No Image</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  {/* <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                    {product.brand}
                  </span> */}
                </div>

                <h3 className="font-['Roboto'] font-semibold text-gray-900 mb-2 line-clamp-2  transition-colors">
                  {product.name}
                </h3>

                {/* Categories */}
                <div className="flex font-['Roboto'] flex-wrap gap-1 mb-3">
                  {product.categories.slice(0, 2).map((category) => (
                    <span
                      key={category.id}
                      className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                    >
                      {category.name}
                    </span>
                  ))}
                  {product.categories.length > 2 && (
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      +{product.categories.length - 2} more
                    </span>
                  )}
                </div>

                {/* Price and Stock */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-lg font-bold text-gray-900">
                      {formatPrice(product.price)}
                    </span>
                    {product.discountPrice > 0 && (
                      <span className="text-sm text-gray-500 line-through ml-2">
                        Rs. {product.discountPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Loading More Indicator */}
        {loadingMore && (
          <div className="flex flex-col items-center justify-center py-8">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mb-3"></div>
            <p className="text-gray-600 text-sm">Loading more products...</p>
          </div>
        )}

        {/* No More Products Indicator */}
        {!hasMore && products.length > 0 && (
          <div className="text-center py-8">
            <p className="text-gray-600">You&apos;ve reached the end of the catalog</p>
          </div>
        )}

        {/* No Products Found */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <Search className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No products found
              </h3>
              <p className="text-gray-600">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}