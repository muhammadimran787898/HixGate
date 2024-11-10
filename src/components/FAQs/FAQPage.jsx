import React, { useState } from 'react'
import { CCard, CCardBody, CCardHeader } from '@coreui/react'
import { Info } from 'lucide-react'
import FAQItem from './FAQItem'
import { faqData } from './faqData'

const FAQPage = () => {
  const [openItems, setOpenItems] = useState({})

  const toggleItem = (id) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
          <div className="flex">
            <Info className="h-5 w-5 text-blue-500 mr-2" />
            <p className="text-sm text-blue-700">
              Everything you need to know about integrating with our API
            </p>
          </div>
        </div>
      </div>

      {/* FAQ Cards */}
      <CCard className="shadow-sm">
        <CCardHeader className="bg-white border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">API Integration Guide</h2>
        </CCardHeader>
        <CCardBody className="p-0">
          {faqData.map((faq) => (
            <FAQItem
              key={faq.id}
              question={faq.question}
              answer={faq.answer}
              isOpen={openItems[faq.id]}
              onClick={() => toggleItem(faq.id)}
              icon={faq.icon}
            />
          ))}
        </CCardBody>
      </CCard>
    </div>
  )
}

export default FAQPage
