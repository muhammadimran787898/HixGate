import React from 'react'
import ApiDocumentationEmbed from './ApidogEmbed'
import { ENDPOINTS } from '@src/api/apiConfig'


const ViewAPIDocsCTA = () => {
  const handleNavigation = () => {
    window.open('https://afyalink.dha.go.ke/apidocs/hie-overview', '_blank')
  }
  return (
    <div className="cta-container">
      <div className="cta-card">
        <h3>Ready to integrate to the HIE?</h3>
        <p>
          Click below to access our comprehensive API documentation where you can learn how to get
          authenticated authenticate, make requests, and leverage our healthcare data services in
          your applications.
        </p>
        <button className="btn btn-primary btn-lg" onClick={handleNavigation}>
          View API Documentation
        </button>
      </div>
      <style jsx>{`
        .cta-container {
          margin-top: 3rem;
        }

        .cta-card {
          background: linear-gradient(135deg, #4e73df 0%, #3c91e6 100%);
          padding: 2.5rem;
          border-radius: 0.75rem;
          color: white;
          text-align: center;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .cta-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          font-weight: 600;
        }

        .cta-card .btn {
          margin-top: 1.5rem;
          background-color: white;
          color: #3c91e6;
          border: none;
          font-weight: 600;
          padding: 0.75rem 1.5rem;
          transition: all 0.2s;
        }

        .cta-card .btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
          background-color: #f8f9fa;
        }
      `}</style>
    </div>
  )
}

export default ViewAPIDocsCTA
