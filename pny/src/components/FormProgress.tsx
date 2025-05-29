import React from 'react'

interface FormProgressProps {
  currentStep: number
  steps: {
    name: string
    component: React.ReactNode
  }[]
  goToStep: (stepIndex: number) => void
  maxVisitedStep: number
}

const FormProgress = ({ currentStep, steps, goToStep, maxVisitedStep }: FormProgressProps) => {
  return (
    <div className="border-b border-gray-200">
      <nav className="md:px-15 px-9 py-6  md:ml-10">
        <ol className="flex items-center justify-between w-full">
          {steps.map((_, index) => {
            const isCurrent = index === currentStep
            const isVisited = index <= maxVisitedStep

            return (
              <li key={index} className="flex items-center flex-1">
                <button
                  type="button"
                  onClick={() => isVisited && goToStep(index)}
                  className="focus:outline-none"
                >
                  <div
                    className={`
                      relative z-10 flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full
                      transition-all duration-200 ease-in-out
                      ${isCurrent
                        ? 'border-2 border-blue-600 text-blue-700'
                        : isVisited
                        ? 'border-2 border-blue-400 text-blue-500 hover:bg-blue-100 cursor-pointer'
                        : 'border-2 border-gray-300 text-gray-500'}
                    `}
                  >
                    {index + 1}
                  </div>
                </button>

                {/* Connector or Arrow */}
                {index < steps.length - 1 && (
                  <div className="flex-1 flex items-center justify-center mx-1 md:mx-4">
                    <div className="w-full h-6 relative">
                      {index < maxVisitedStep ? (
                        // Blue arrow for visited steps
                        <div
                          className="absolute md:right-4 top-1/2 -mt-1.5 w-3 h-3 transform rotate-45 border-t-2 border-r-2 border-blue-500 animate-pulse"
                        />
                      ) : (
                        // Gray line only for future/unvisited
                        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-300" />
                      )}
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </div>
  )
}

export default FormProgress
