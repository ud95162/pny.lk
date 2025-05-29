import React from 'react'
import { useFormContext } from 'react-hook-form'
const ContactPersonDetails = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext()
  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-6">
        2. Contact Person Details
      </h2>
      <div className="space-y-6">
        <div>
            <label
            htmlFor="contactPersonName"
            className="block text-sm font-medium text-gray-700"
            >
            Full Name <span className="text-red-500">*</span>
            </label>
            <input
            type="text"
            id="contactPersonName"
            {...register('contactPersonName', {
              required: 'Full name is required',
            })}
            className={`mt-1 block w-full px-3 py-2 border ${errors.contactPersonName ? 'border-red-300' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
            />
            {errors.contactPersonName && (
            <p className="mt-1 text-sm text-red-600">
              {errors.contactPersonName.message as string}
            </p>
            )}
        </div>
        <div>
          <label
            htmlFor="designation"
            className="block text-sm font-medium text-gray-700"
          >
            Designation 
          </label>
          <input
            type="text"
            id="designation"
            placeholder="e.g., Owner, Manager, Purchasing Officer"
            {...register('designation')}

            className={`mt-1 block w-full px-3 py-2 border ${errors.designation ? 'border-red-300' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
          />
          {errors.designation && (
            <p className="mt-1 text-sm text-red-600">
              {errors.designation.message as string}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="mobileNumber"
            className="block text-sm font-medium text-gray-700"
          >
            Mobile Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="mobileNumber"
            {...register('mobileNumber', {
              required: 'Mobile number is required',
              pattern: {
                value: /^[0-9+\-\s()]+$/,
                message: 'Please enter a valid mobile number',
              },
            })}
            className={`mt-1 block w-full px-3 py-2 border ${errors.mobileNumber ? 'border-red-300' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
          />
          {errors.mobileNumber && (
            <p className="mt-1 text-sm text-red-600">
              {errors.mobileNumber.message as string}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="whatsappNumber"
            className="block text-sm font-medium text-gray-700"
          >
            WhatsApp Number (Optional)
          </label>
          <input
            type="tel"
            id="whatsappNumber"
            {...register('whatsappNumber', {
              pattern: {
                value: /^[0-9+\-\s()]+$/,
                message: 'Please enter a valid WhatsApp number',
              },
            })}
            className={`mt-1 block w-full px-3 py-2 border ${errors.whatsappNumber ? 'border-red-300' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
          />
          {errors.whatsappNumber && (
            <p className="mt-1 text-sm text-red-600">
              {errors.whatsappNumber.message as string}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="contactPersonEmail"
            className="block text-sm font-medium text-gray-700"
          >
            Email Address 
          </label>
          <input
            type="email"
            id="contactPersonEmail"
            {...register('contactPersonEmail')}
            className={`mt-1 block w-full px-3 py-2 border ${errors.contactPersonEmail ? 'border-red-300' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
          />
          {errors.contactPersonEmail && (
            <p className="mt-1 text-sm text-red-600">
              {errors.contactPersonEmail.message as string}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
export default ContactPersonDetails
