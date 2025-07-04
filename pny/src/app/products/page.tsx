"use client";

import { useState, useEffect } from "react";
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
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    filterAndSortProducts();
  }, [products, searchTerm, selectedCategory, sortBy]);

  const fetchProducts = async () => {
    try {
      const response = await fetch(
        "https://shop.creative.lk/api/products/filter?minPrice=0.00&maxPrice=999000.00&brand=PNY&page=0&size=10"
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // 👇 Extract products from `data.content`
      const products = data.content || [];

      setProducts(products);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching products:", error);
      setLoading(false);
    }
  };

  const filterAndSortProducts = () => {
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

  // const getAllCategories = () => {
  //   const categories = new Set<string>();
  //   products.forEach((product) => {
  //     product.categories.forEach((cat) => {
  //       categories.add(cat.name);
  //     });
  //   });
  //   return Array.from(categories);
  // };

  const formatPrice = (price: number) => {
    return price > 0 ? `Rs. ${price.toLocaleString()}` : "Contact for Price";
  };

  // const stripHtml = (html: string) => {
  //   return html.replace(/<[^>]*>/g, "").slice(0, 100) + "...";
  // };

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
      {/* Header
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">PNY Product Catalog</h1>
              <p className="text-gray-600 mt-1">Professional storage solutions</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-blue-100 px-3 py-1 rounded-full">
                <span className="text-blue-800 font-medium">{filteredProducts.length} Products</span>
              </div>
            </div>
          </div>
        </div>
      </header> */}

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

      {/* Filters */}
      {/* <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between"> */}
      {/* Search */}
      {/* <div className="relative flex-1 max-w-md w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div> */}

      {/* Category Dropdown */}
      {/* <div className="w-full md:w-1/3">
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="all">All Categories</option>
                {getAllCategories().map((catName) => (
                  <option key={catName} value={catName}>
                    {catName}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div> */}

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-sm  transition-all duration-300 overflow-hidden group cursor-pointer border border-gray-100"
              onClick={navigateTodetails(product.id)}
            >
              {/* Product Image */}
              <div className="relative h-48 bg-gray-100 overflow-hidden group-hover:scale-125 transition-transform duration-700">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  unoptimized
                  fill
                  className="object-contain "
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "/api/placeholder/300/200";
                  }}
                />

                {/* Badges */}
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

                {/* <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {stripHtml(product.description)}
                </p> */}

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
