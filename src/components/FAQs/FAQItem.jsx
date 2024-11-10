import React, { useState } from 'react'
import { ChevronDown, ChevronUp, Info } from 'lucide-react'

// FAQ Item Component
const FAQItem = ({ question, answer, isOpen, onClick, icon: Icon, iconClassName }) => {
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        className={`w-full text-left py-4 px-6 flex items-center justify-between hover:bg-gray-50 focus:outline-none ${
          isOpen ? 'bg-blue-50' : ''
        }`}
        onClick={onClick}
      >
        <div className="flex items-center space-x-3">
          <div
            className={`p-2 rounded-full ${
              isOpen ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
            }`}
          >
            <Icon className={`h-5 w-5 ${iconClassName}`} />
          </div>
          <span className={`font-medium ${isOpen ? 'text-blue-600' : 'text-gray-900'}`}>
            {question}
          </span>
        </div>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-6 pb-4 pt-2">
          <div className="prose max-w-none text-gray-600 pl-11">{answer}</div>
        </div>
      )}
    </div>
  )
}
export default FAQItem
