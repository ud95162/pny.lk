import React from "react";
import { useFormContext } from "react-hook-form";
const BusinessInformation = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-6">
        1. Business Information
      </h2>
      <div className="space-y-6">
        <div>
          <label
            htmlFor="companyName"
            className="block text-sm font-medium text-gray-700"
          >
            Company Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="companyName"
            {...register("companyName", {
              required: "Company name is required",
            })}
            className={`mt-1 block w-full px-3 py-2 border ${
              errors.companyName ? "border-red-300" : "border-gray-300"
            } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
          />
          {errors.companyName && (
            <p className="mt-1 text-sm text-red-600">
              {errors.companyName.message as string}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="businessRegistrationNumber"
            className="block text-sm font-medium text-gray-700"
          >
            Business Registration Number
          </label>
          <input
            type="text"
            id="businessRegistrationNumber"
            {...register("businessRegistrationNumber")}
            className={`mt-1 block w-full px-3 py-2 border ${
              errors.businessRegistrationNumber
                ? "border-red-300"
                : "border-gray-300"
            } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
          />
          {errors.businessRegistrationNumber && (
            <p className="mt-1 text-sm text-red-600">
              {errors.businessRegistrationNumber.message as string}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="businessType"
            className="block text-sm font-medium text-gray-700"
          >
            Type of Business
          </label>
          <select
            id="businessType"
            {...register("businessType")}
            defaultValue=""
            className={`mt-1 block w-full px-3 py-2 border ${
              errors.businessType ? "border-red-300" : "border-gray-300"
            } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
          >
            <option value="" disabled hidden className="text-gray-100">
              Select business type
            </option>
            <option value="Sole Proprietor">Sole Proprietor</option>
            <option value="Partnership">Partnership</option>
            <option value="Private Limited">Private Limited (Pvt Ltd)</option>
            <option value="Retailer">Retailer</option>
            <option value="Reseller">Reseller</option>
            <option value="Other">Other</option>
          </select>

          {errors.businessType && (
            <p className="mt-1 text-sm text-red-600">
              {errors.businessType.message as string}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="businessNature"
            className="block text-sm font-medium text-gray-700"
          >
            Nature of Business
          </label>
          <select
            id="businessNature"
            {...register("businessNature")}
             defaultValue=""
            className={`mt-1 block w-full px-3 py-2 border ${
              errors.businessNature ? "border-red-300" : "border-gray-300"
            } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
          >
            <option value="" disabled hidden>
              Select nature of business
            </option>
            <option value="Printer & Toner Sales">Printer & Toner Sales</option>
            <option value="IT / Electronics Retail">
              IT / Electronics Retail
            </option>
            <option value="Stationery Supplier">Stationery Supplier</option>
            <option value="General Store">General Store</option>
            <option value="Online Reseller">Online Reseller</option>
            <option value="Other">Other</option>
          </select>
          {errors.businessNature && (
            <p className="mt-1 text-sm text-red-600">
              {errors.businessNature.message as string}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="businessAddress"
            className="block text-sm font-medium text-gray-700"
          >
            Business Address
          </label>
          <textarea
            id="businessAddress"
            rows={3}
            {...register("businessAddress")}
            className={`mt-1 block w-full px-3 py-2 border ${
              errors.businessAddress ? "border-red-300" : "border-gray-300"
            } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
          />
          {errors.businessAddress && (
            <p className="mt-1 text-sm text-red-600">
              {errors.businessAddress.message as string}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="district"
            className="block text-sm font-medium text-gray-700"
          >
            District / City
          </label>
          <input
            type="text"
            id="district"
            {...register("district")}
            className={`mt-1 block w-full px-3 py-2 border ${
              errors.district ? "border-red-300" : "border-gray-300"
            } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
          />
          {errors.district && (
            <p className="mt-1 text-sm text-red-600">
              {errors.district.message as string}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="contactNumber"
            className="block text-sm font-medium text-gray-700"
          >
            Contact Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="contactNumber"
            {...register("contactNumber", {
              required: "Contact number is required",
              pattern: {
                value: /^[0-9+\-\s()]+$/,
                message: "Please enter a valid phone number",
              },
            })}
            className={`mt-1 block w-full px-3 py-2 border ${
              errors.contactNumber ? "border-red-300" : "border-gray-300"
            } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
          />
          {errors.contactNumber && (
            <p className="mt-1 text-sm text-red-600">
              {errors.contactNumber.message as string}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Please enter a valid email address",
              },
            })}
            className={`mt-1 block w-full px-3 py-2 border ${
              errors.email ? "border-red-300" : "border-gray-300"
            } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">
              {errors.email.message as string}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
export default BusinessInformation;
