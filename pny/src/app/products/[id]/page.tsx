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
} from "lucide-react";
// import productDatabase from "/products.json"; // Adjust the import path as necessary

const ProductDetail = () => {
  const params = useParams();
  const id = params?.id?.toString();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState<any>(null);

  const [images, setImages] = useState<string[]>([]);
  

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
          const foundProduct = data.find(
            (item: any) => item.id === productId);
          if (!foundProduct) {
            throw new Error("Product not found");
          }
          
          // Combine main image with gallery images
          const allImages = [
            foundProduct.imageUrl,
            ...(foundProduct.galleryUrls || [])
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
    if (product && quantity < product.stock) {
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
          <p className="text-gray-600">Please wait while we fetch the product details.</p>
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
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-white rounded-lg overflow-hidden">
              <img
                src={images[selectedImage] || product.imageUrl}
                alt={product.name}
                className="w-full h-full object-contain p-8"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {images.map((img: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square bg-white rounded-lg p-2 border-2 ${
                    selectedImage === index
                      ? "border-blue-600"
                      : "border-transparent"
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

          {/* Info */}
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {product.name}
              </h1>
              <p className="text-gray-600">{product.shortDescription}</p>
            </div>

            <div className="p-6 rounded-lg ">
              <div className="flex justify-between items-center mb-4">
                <span className="text-3xl font-bold text-gray-900">
                  Rs. {product.price.toFixed(2)}
                </span>
               
              </div>
              
            </div>

            {/* <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-semibold mb-4">Specifications</h2>
              <div className="space-y-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="grid grid-cols-2 gap-4">
                    <span className="text-gray-600">{key}</span>
                    <span className="text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-semibold mb-4">Key Features</h2>
              <ul className="space-y-2">
                {product.features.map((feature: string, index: number) => (
                  <li
                    key={index}
                    className="flex items-center text-gray-600"
                  >
                    <CheckIcon className="w-5 h-5 mr-2 text-green-600" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-semibold mb-4">
                Printer Compatibility
              </h2>
              <div className="space-y-2">
                {product.compatibility.map((printer: string, index: number) => (
                  <div key={index} className="flex items-center text-gray-600">
                    <PrinterIcon className="w-5 h-5 mr-2" />
                    {printer}
                  </div>
                ))}
              </div>
            </div> */}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;