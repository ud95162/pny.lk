"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  MinusIcon,
  PlusIcon,
  CheckIcon,
  PrinterIcon,
  TruckIcon,
  ShieldCheckIcon,
  ArrowLeftIcon,
  CalendarIcon,
  TagIcon,
  PackageIcon,
  StarIcon,
  AlertCircleIcon,
} from "lucide-react";

const ProductDetail = () => {
  const params = useParams();
  const id = params?.id?.toString();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState<any>(null);

  const [images, setImages] = useState<string[]>([]);

  const unescapeHTML = (str: string | undefined) => {
    if (!str) return "";
    return str
      .replace(/\\n/g, "\n")
      .replace(/\\t/g, "\t")
      .replace(/\\r/g, "\r")
      .replace(/\\'/g, "'")
      .replace(/\\"/g, '"')
      .replace(/\\\\/g, "\\");
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  useEffect(() => {
    if (id) {
      setLoading(true);
      const fetchProduct = async () => {
        try {
          const res = await fetch("/products.json");
          const data = await res.json();
          const productId = parseInt(id);
          console.log("Product ID:", productId);
          console.log("Fetched data:", data);
          const foundProduct = data.find((item: any) => item.id === productId);
          if (!foundProduct) {
            throw new Error("Product not found");
          }
          console.log("====================================");
          console.log("Found product:", foundProduct);
          console.log("====================================");

          // Combine main image with gallery images
          const allImages = [
            foundProduct.imageUrl,
            ...(foundProduct.galleryUrls || []),
          ].filter(Boolean); // Remove any null/undefined values

          setImages(allImages);
          setProduct(foundProduct || null);
          setSelectedImage(0);
          setQuantity(1);
          setLoading(false);
        } catch (error) {
          setProduct(null);
        }
      };
      fetchProduct();
    }
  }, [id]);

  const incrementQuantity = () => {
    if (product && quantity < product.stockQuantity) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    console.log(`Added ${quantity} of product ${id} to cart`);
  };

  const handleBackToShop = () => {
    router.push("/products");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Loading...</h1>
          <p className="text-gray-600">
            Please wait while we fetch the product details.
          </p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Product Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            The product you're looking for doesn't exist.
          </p>
          <button
            onClick={handleBackToShop}
            className="bg-blue-600 text-white px-6 py-3 rounded-sm hover:bg-blue-700 transition-colors flex items-center gap-2 mx-auto"
          >
            <ArrowLeftIcon className="w-5 h-5" />
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 mt-20 max-w-7xl mx-auto">
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Product Header */}
          <div className="mb-8">
            <button
              onClick={handleBackToShop}
              className="mb-4 text-blue-600 hover:text-blue-800 flex items-center gap-2"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              Back to Products
            </button>

            {/* Product Status Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              {product.featured && (
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                  <StarIcon className="w-4 h-4" />
                  Featured
                </span>
              )}
              {product.inStock ? (
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                  <CheckIcon className="w-4 h-4" />
                  In Stock
                </span>
              ) : (
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                  <AlertCircleIcon className="w-4 h-4" />
                  Out of Stock
                </span>
              )}
              {!product.published && (
                <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                  Draft
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
            {/* Images */}
            <div className="space-y-4">
                <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-lg w-92 h-92">
                <img
                  src={images[selectedImage] || product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-contain p-4"
                />
                </div>
              <div className="grid grid-cols-4 gap-4">
                {images.map((img: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square bg-white rounded-lg p-2 border-2 shadow-sm hover:shadow-md transition-shadow ${
                      selectedImage === index
                        ? "border-blue-600"
                        : "border-gray-200"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6  ">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  {product.name}
                </h1>

                {/* Brand */}
                <div className="flex items-center gap-2 mb-4">
                  <TagIcon className="w-5 h-5 text-gray-500" />
                  <span className="text-lg font-medium text-gray-700">
                    Brand: {product.brand}
                  </span>
                </div>

                {/* SKU */}
                {product.sku && (
                  <div className="flex items-center gap-2 mb-4">
                    <PackageIcon className="w-5 h-5 text-gray-500" />
                    <span className="text-sm text-gray-600">
                      SKU: {product.sku}
                    </span>
                  </div>
                )}

                {/* Short Description */}
                <div
                  className="text-gray-600 mb-6"
                  dangerouslySetInnerHTML={{
                    __html: unescapeHTML(product.shortDescription),
                  }}
                />
              </div>
              {/* Categories */}
              {product.categories && product.categories.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Categories
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.categories.map((category: any, index: number) => (
                      <span
                        key={category.id || index}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {category.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Pricing */}
              <div className=" p-6 rounded-lg ">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    {product.discountPrice > 0 ? (
                      <div className="space-y-2">
                        <span className="text-3xl font-bold text-red-600">
                          Rs. {product.discountPrice.toFixed(2)}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-xl text-gray-500 line-through">
                            Rs. {product.price.toFixed(2)}
                          </span>
                          <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-medium">
                            {Math.round(
                              ((product.price - product.discountPrice) /
                                product.price) *
                                100
                            )}
                            % OFF
                          </span>
                        </div>
                      </div>
                    ) : (
                      <span className="text-3xl font-bold text-gray-900">
                        Rs. {product.price.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
                {/* inquire now */}
                <button
                  onClick={handleAddToCart}
                  className="w-full border border-red-500 text-red-500 py-3 px-6 rounded-lg font-semibold hover:bg-red-50 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Inquire Now
                </button>
              </div>
            </div>
          </div>

          {/* Full Description */}
          {product.description && (
            <div className="mb-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Description
              </h3>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div
                  className="prose max-w-none text-gray-700"
                  dangerouslySetInnerHTML={{
                    __html: unescapeHTML(product.description),
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;
