import React from 'react'
import { useFormContext } from 'react-hook-form'
const OperationalDetails = () => {
  const {
    register,
    formState: { errors },
    watch,
  } = useFormContext()
  const sellsToner = watch('sellsTonerOrPrinterAccessories')
  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-6">
        3. Operational Details
      </h2>
      <div className="space-y-6">
        <div>
          <label
            htmlFor="yearsInBusiness"
            className="block text-sm font-medium text-gray-700"
          >
            How long have you been in business?{' '}
           
          </label>
          <select
            id="yearsInBusiness"
            {...register('yearsInBusiness')}

            className={`mt-1 block w-full px-3 py-2 border ${errors.yearsInBusiness ? 'border-red-300' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
          >
            <option value="">Select years in business</option>
            <option value="Less than 1 year">Less than 1 year</option>
            <option value="1-3 years">1-3 years</option>
            <option value="3-5 years">3-5 years</option>
            <option value="5+ years">5+ years</option>
          </select>
          {errors.yearsInBusiness && (
            <p className="mt-1 text-sm text-red-600">
              {errors.yearsInBusiness.message as string}
            </p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Do you currently sell toner or printer accessories?{' '}
            <span className="text-red-500">*</span>
          </label>
          <div className="flex gap-4">
            <div className="flex items-center">
              <input
                id="sellsTonerYes"
                type="radio"
                value="Yes"
                {...register('sellsTonerOrPrinterAccessories', {
                  required: 'Please select an option',
                })}
                className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <label
                htmlFor="sellsTonerYes"
                className="ml-2 block text-sm text-gray-700"
              >
                Yes
              </label>
            </div>
            <div className="flex items-center">
              <input
                id="sellsTonerNo"
                type="radio"
                value="No"
                {...register('sellsTonerOrPrinterAccessories', {
                  required: 'Please select an option',
                })}
                className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <label
                htmlFor="sellsTonerNo"
                className="ml-2 block text-sm text-gray-700"
              >
                No
              </label>
            </div>
          </div>
          {errors.sellsTonerOrPrinterAccessories && (
            <p className="mt-1 text-sm text-red-600">
              {errors.sellsTonerOrPrinterAccessories.message as string}
            </p>
          )}
        </div>
        {sellsToner === 'Yes' && (
          <div>
            <label
              htmlFor="currentBrands"
              className="block text-sm font-medium text-gray-700"
            >
              Current brands you deal with
            </label>
            <input
              type="text"
              id="currentBrands"
              {...register('currentBrands')}
              placeholder="e.g., HP, Canon, Epson"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        )}
        <div>
          <label
            htmlFor="expectedPurchaseVolume"
            className="block text-sm font-medium text-gray-700"
          >
            Expected Monthly Purchase Volume (LKR)
          </label>
          <select
            id="expectedPurchaseVolume"
            {...register('expectedPurchaseVolume')}
            className={`mt-1 block w-full px-3 py-2 border ${errors.expectedPurchaseVolume ? 'border-red-300' : 'border-gray-300'} rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
          >
            <option value="">Select purchase volume</option>
            <option value="Less than 50,000">Less than 50,000 LKR</option>
            <option value="50,000 - 100,000">50,000 - 100,000 LKR</option>
            <option value="100,000 - 250,000">100,000 - 250,000 LKR</option>
            <option value="250,000 - 500,000">250,000 - 500,000 LKR</option>
            <option value="500,000+">500,000+ LKR</option>
          </select>
          {errors.expectedPurchaseVolume && (
            <p className="mt-1 text-sm text-red-600">
              {errors.expectedPurchaseVolume.message as string}
            </p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Do you own a physical store or sell online?{' '}
            <span className="text-red-500">*</span>
          </label>
          <div className="space-y-2">
            <div className="flex items-center">
              <input
                id="physicalStore"
                type="checkbox"
                value="Physical Store"
                {...register('storeType', {
                  required: 'Please select at least one option',
                })}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label
                htmlFor="physicalStore"
                className="ml-2 block text-sm text-gray-700"
              >
                Physical Store
              </label>
            </div>
            <div className="flex items-center">
              <input
                id="onlineStore"
                type="checkbox"
                value="Online Store"
                {...register('storeType', {
                  required: 'Please select at least one option',
                })}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label
                htmlFor="onlineStore"
                className="ml-2 block text-sm text-gray-700"
              >
                Online Store
              </label>
            </div>
          </div>
          {errors.storeType && (
            <p className="mt-1 text-sm text-red-600">
              {errors.storeType.message as string}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
export default OperationalDetails
