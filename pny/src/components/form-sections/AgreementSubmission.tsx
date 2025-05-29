import React from 'react'
import { useFormContext } from 'react-hook-form'
const AgreementSubmission = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext()
  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-6">
        5. Agreement & Submission
      </h2>
      <div className="space-y-6">
        <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
          <h3 className="font-medium text-gray-900 mb-2">
            Terms & Conditions Summary
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            By becoming an authorized Amida.lk dealer, you agree to:
          </p>
          <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
            <li>Maintain minimum monthly purchase requirements</li>
            <li>Adhere to Amida.lk`s pricing guidelines</li>
            <li>Properly represent Amida.lk products</li>
            <li>Participate in periodic dealer training sessions</li>
            <li>Provide accurate information in this registration form</li>
          </ul>
        </div>
        <div className="space-y-4">
          <div className="flex items-start">
            <div className="flex items-center h-5">
              <input
                id="agreeTerms"
                type="checkbox"
                {...register('agreeTerms', {
                  required: 'You must agree to the terms and conditions',
                })}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
            </div>
            <div className="ml-3">
              <label
                htmlFor="agreeTerms"
                className="text-sm font-medium text-gray-700"
              >
                I agree to the Terms & Conditions of becoming an authorized
                Amida.lk dealer
              </label>
              {errors.agreeTerms && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.agreeTerms.message as string}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-start">
            <div className="flex items-center h-5">
              <input
                id="confirmInformation"
                type="checkbox"
                {...register('confirmInformation', {
                  required:
                    'You must confirm that the information is true and accurate',
                })}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
            </div>
            <div className="ml-3">
              <label
                htmlFor="confirmInformation"
                className="text-sm font-medium text-gray-700"
              >
                I confirm that the above information is true and accurate{' '}
                
              </label>
              {errors.confirmInformation && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.confirmInformation.message as string}
                </p>
              )}
            </div>
          </div>
        </div>
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>
            Thank you for your interest in becoming an Amida.lk authorized
            dealer. We will review your application and contact you within 3-5
            business days.
          </p>
        </div>
      </div>
    </div>
  )
}
export default AgreementSubmission
