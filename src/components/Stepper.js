// import React, { useState } from 'react'

// const steps = [
//   { id: 1, name: 'Select campaign settings', optional: false },
//   { id: 2, name: 'Create an ad group', optional: true },
//   { id: 3, name: 'Create an ad', optional: false },
// ]

// const Stepper = () => {
//   const [currentStep, setCurrentStep] = useState(1)

//   const nextStep = () => {
//     if (currentStep < steps.length) {
//       setCurrentStep(currentStep + 1)
//     }
//   }

//   const prevStep = () => {
//     if (currentStep > 1) {
//       setCurrentStep(currentStep - 1)
//     }
//   }

//   return (
//     <div className="w-full max-w-4xl mx-auto mt-10">
//       <div className="flex items-center justify-between mb-8">
//         {steps.map((step, index) => (
//           <div key={step.id} className="relative flex-1 text-center">
//             <div className="flex items-center justify-center">
//               <div
//                 className={`w-8 h-8 rounded-full border-2 ${
//                   currentStep > index + 1
//                     ? 'bg-blue-500 border-blue-500 text-white'
//                     : currentStep === index + 1
//                       ? 'bg-blue-500 text-white border-blue-500'
//                       : 'bg-gray-300 text-gray-600 border-gray-300'
//                 } flex items-center justify-center`}
//               >
//                 {currentStep > index + 1 ? '✔' : step.id}
//               </div>
//               <div className="absolute w-full h-0.5 bg-gray-300 left-4 -top-4" />
//               {index > 0 && (
//                 <div
//                   className={`absolute w-full h-0.5 ${
//                     currentStep > index ? 'bg-blue-500' : 'bg-gray-300'
//                   } left-4 -top-4`}
//                 />
//               )}
//             </div>
//             <div className="mt-2 text-sm font-medium">
//               {step.name}
//               {step.optional && <span className="text-gray-500 text-xs"> Optional</span>}
//             </div>
//           </div>
//         ))}
//       </div>
//       <div className="p-4 border rounded-lg">
//         {currentStep === 1 && <div>Content for Step 1</div>}
//         {currentStep === 2 && <div>Content for Step 2</div>}
//         {currentStep === 3 && <div>Content for Step 3</div>}
//       </div>
//       <div className="flex justify-between mt-4">
//         <button
//           onClick={prevStep}
//           className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:text-gray-300"
//           disabled={currentStep === 1}
//         >
//           BACK
//         </button>
//         <div className="flex space-x-4">
//           {currentStep < steps.length && (
//             <button
//               onClick={() => setCurrentStep(steps.length)}
//               className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-100"
//             >
//               SKIP
//             </button>
//           )}
//           <button
//             onClick={nextStep}
//             className="px-4 py-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600 disabled:bg-blue-300"
//             disabled={currentStep === steps.length}
//           >
//             NEXT
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Stepper
