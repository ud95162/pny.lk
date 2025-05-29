import React from 'react'
import DealerRegistrationForm from '../../components/DealerRegistrationForm'


const RegistrationDetails = () => {
  return (
    <>
    <div className="min-h-screen mt-20 bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Dealer Registration
        </h1>
        <p className="mt-2 text-gray-600">
          Join Amida.lk as an authorized dealer
        </p>
      </div>
      <DealerRegistrationForm />
    </div>
  </div>
  </>
  )
}

export default RegistrationDetails