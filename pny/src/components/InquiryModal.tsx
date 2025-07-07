"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import SuccessMsgModal from "../components/SuccessMsgModal";
import { useRouter } from "next/navigation";

export interface InquiryProduct {
  name: string;
  brand: string | string[];
  category?: string;
  imageUrl?: string;
  supports?: string | string[];
}

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: InquiryProduct;
  title?: string;
}

const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  product,
  title,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    contactNo: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      ...formData,
      productName: product.name,
      productBrand: Array.isArray(product.brand)
        ? product.brand.join(", ")
        : product.brand,
      productCategory: product.category || "",
      productSupports: Array.isArray(product.supports)
        ? product.supports.join(", ")
        : product.supports || "",
    };

    try {
      const response = await fetch(
        "/api/send-inquiry-email",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        setFormData({
          name: "",
          companyName: "",
          contactNo: "",
          email: "",
          message: "",
        });
        setIsModalOpen(true);
      } else {
        alert("❌ Failed to submit inquiry.");
      }
    } catch (error) {
      console.error("Error sending inquiry:", error);
      alert("❌ Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50">
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div className="fixed px-5 items-center justify-center inset-0 flex flex-col">
        <div className="relative bg-white w-full max-w-xl max-h-[95vh] rounded-lg shadow-lg overflow-hidden flex flex-col">
          {/* Header */}
          <div className="p-4 ml-5 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-lg font-bold">{title || "Product Inquiry"}</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="overflow-y-auto p-10 custom-scrollbar">
            {/* Product Info */}
            <div className="text-center mb-4 pb-2 border-b border-gray-200">
              <h3 className="text-base font-semibold">{product.name}</h3>
              <p className="text-sm text-gray-600">
                Brand:{" "}
                {Array.isArray(product.brand)
                  ? product.brand.join(", ")
                  : product.brand}
              </p>
              {product.category && (
                <p className="text-sm text-gray-600">
                  Category: {product.category}
                </p>
              )}
              {product.supports && (
                <div className="mt-1">
                  <p className="text-sm text-gray-600 font-medium">
                    COMPATIBLE WITH:
                  </p>
                  <p className="text-xs">
                    {Array.isArray(product.supports)
                      ? product.supports.join(", ")
                      : product.supports}
                  </p>
                </div>
              )}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700"
                >
                  Name<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-1 py-1.5 px-2 block w-full border border-gray-300 rounded-md text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="companyName"
                  className="block text-sm font-medium text-gray-700"
                >
                  Company Name
                </label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  className="mt-1 py-1.5 px-2 block w-full border border-gray-300 rounded-md text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="contactNo"
                  className="block text-sm font-medium text-gray-700"
                >
                  Contact Number<span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="contactNo"
                  value={formData.contactNo}
                  onChange={handleChange}
                  required
                  className="mt-1 py-1.5 px-2 block w-full border border-gray-300 rounded-md text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email<span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-1 py-1.5 px-2 block w-full border border-gray-300 rounded-md text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700"
                >
                  Message
                </label>
                <textarea
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="mt-1 py-1.5 px-2 block w-full border border-gray-300 rounded-md text-sm"
                ></textarea>
              </div>
            </form>
          </div>

          {/* Footer */}
          <div className="bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 flex justify-end items-center space-x-3 shadow-lg h-[80px]">
            <button
              type="button"
              className="px-4 py-2 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              form="productInquiryForm"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
            >
              {isSubmitting ? "Sending..." : "Submit"}
            </button>
          </div>
        </div>
      </div>

      <SuccessMsgModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          onClose(); 
          router.push("/");
        }}
      />
    </div>
  );
};

export default InquiryModal;
