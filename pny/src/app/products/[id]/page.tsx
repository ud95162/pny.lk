"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import InquiryModal from "@/components/InquiryModal";
import {
  ArrowLeftIcon,
  TagIcon,
  PackageIcon,
  ChevronUpIcon,
  ChevronDownIcon,
} from "lucide-react";

const ProductDetail = () => {
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const params = useParams();
  const id = params?.id?.toString();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState<any>(null);

  const [images, setImages] = useState<string[]>([]);
  const [thumbnailStartIndex, setThumbnailStartIndex] = useState(0);

  const VISIBLE_THUMBNAILS = 4;

  const formatPrice = (price: number) => {
    return price > 0 ? `Rs. ${price.toLocaleString()}` : "Contact for Price";
  };

  const unescapeHTML = (str: string | undefined) => {
    if (!str) return "";
    return str
      .replace(/\\n/g, "\n")
      .replace(/\\n/g, "<br>")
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
          setThumbnailStartIndex(0);
          setLoading(false);
        } catch (error) {
          setProduct(null);
        }
      };
      fetchProduct();
    }
  }, [id]);

  // const incrementQuantity = () => {
  //   if (product && quantity < product.stockQuantity) {
  //     setQuantity(quantity + 1);
  //   }
  // };

  // const decrementQuantity = () => {
  //   if (quantity > 1) {
  //     setQuantity(quantity - 1);
  //   }
  // };

  const handleInquireNow = () => {
    setShowInquiryModal(true);
  };

  const handleBackToShop = () => {
    router.push("/products");
  };

  const scrollThumbnailsUp = () => {
    if (thumbnailStartIndex > 0) {
      setThumbnailStartIndex(thumbnailStartIndex - 1);
    }
  };

  const scrollThumbnailsDown = () => {
    if (thumbnailStartIndex + VISIBLE_THUMBNAILS < images.length) {
      setThumbnailStartIndex(thumbnailStartIndex + 1);
    }
  };

  const handleThumbnailClick = (index: number) => {
    const actualIndex = thumbnailStartIndex + index;
    setSelectedImage(actualIndex);
  };

  const getVisibleThumbnails = () => {
    return images.slice(
      thumbnailStartIndex,
      thumbnailStartIndex + VISIBLE_THUMBNAILS
    );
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
    <div className="min-h-screen bg-gray-50 mt-22 max-w-7xl mx-auto">
      <main className="pb-16">
        <div className="container mx-auto px-4">
          {/* Product Header */}
          <div className="mb-10">
            <div className="pt-4 border-t border-white/20 ">
              <button
                onClick={handleBackToShop}
                className="block text-center font-['Roboto'] border border-gray-200 font-semibold text-[16px] bg-white text-black px-[20px] py-[11px] rounded-[6px] shadow-lg transform transition-transform duration-300 ease-in-out hover:scale-105"
              >
                Back to Products
              </button>
            </div>
          </div>

          {/* 2 Column Layout: Images Section (50%) | Product Info (50%) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Left Column: Images Section - Small Thumbnails + Large Image */}
            <div className="flex gap-0">
              {/* Small Thumbnail Images with Scroll Controls */}
              <div className="flex flex-col mr-4">
                {/* Up Arrow - only show if there are images above */}
                {thumbnailStartIndex > 0 && (
                  <button
                    onClick={scrollThumbnailsUp}
                    className="w-20 h-8 flex items-center justify-center   rounded-lg mb-2 hover:bg-gray-50 transition-colors"
                  >
                    <ChevronUpIcon className="w-7 h-7 text-gray-600 hover:scale-125" />
                  </button>
                )}

                {/* Visible Thumbnails */}
                <div className="flex flex-col gap-2">
                  {getVisibleThumbnails().map((img: string, index: number) => {
                    const actualIndex = thumbnailStartIndex + index;
                    return (
                      <button
                        key={actualIndex}
                        onClick={() => setSelectedImage(actualIndex)}
                        className={`w-20 h-20 aspect-square bg-white rounded-lg p-1 border-2 shadow-sm hover:shadow-md transition-shadow ${
                          selectedImage === actualIndex
                            ? "border-blue-600"
                            : "border-gray-200"
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${product.name} ${actualIndex + 1}`}
                          className="w-full h-full object-contain"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Down Arrow - only show if there are more images below */}
                {thumbnailStartIndex + VISIBLE_THUMBNAILS < images.length && (
                  <button
                    onClick={scrollThumbnailsDown}
                    className="w-20 h-8 flex items-center justify-center  rounded-lg mt-2 hover:bg-gray-50 transition-colors"
                  >
                    <ChevronDownIcon className="w-7 h-7 text-gray-600 hover:scale-125" />
                  </button>
                )}
              </div>

              {/* Large Image */}
              <div className="flex-1">
                <div className="w-full h-100 bg-white rounded-lg overflow-hidden shadow-lg">
                  <img
                    src={images[selectedImage] || product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-contain p-4"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-4">
                  {product.name}
                </h1>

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
                  className="text-gray-600 mb-2"
                  dangerouslySetInnerHTML={{
                    __html: unescapeHTML(product.shortDescription),
                  }}
                />
              </div>

              {/* Pricing */}
              <div className=" rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    {product.discountPrice > 0 ? (
                      <div className="space-y-2">
                        <span className="text-2xl font-bold text-red-600">
                          Rs. {product.discountPrice.toFixed(2)}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-lg text-gray-500 line-through">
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
                      <span className="text-2xl font-bold text-gray-900">
                        {formatPrice(product.price.toFixed(2))}
                      </span>
                    )}
                  </div>
                </div>
                {/* inquire now */}
                <button
                  onClick={handleInquireNow}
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
      <InquiryModal
        isOpen={showInquiryModal}
        onClose={() => setShowInquiryModal(false)}
        product={{
          name: product.name,
          brand: product.brand,
          category: product.MainCategory,
          imageUrl: product.imageUrl,
          supports: product.supports,
        }}
      />
    </div>
  );
};

export default ProductDetail;
