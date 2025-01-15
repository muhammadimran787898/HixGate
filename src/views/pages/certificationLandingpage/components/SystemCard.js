import React from 'react'
import PendingButton from './pendignbutton'
import ApprovedButton from './approvedbutton'
import { Link } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import { Trash2 } from 'lucide-react'

const SystemCard = ({ title, status, source, icon, name, onDelete }) => {
  const API_BASE_URL = import.meta.env.VITE_PROD_PROXY_BASE_URL
  console.log(name, 'g')
  return (
    <>
      <div className="relative flex flex-col my-6 bg-white shadow-sm border border-slate-200 rounded-lg w-96 p-6">
        <div className="flex items-center mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            className="h-6 w-6 text-slate-600"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
            />
          </svg>
          <h5 className="ml-3 text-lg font-semibold text-gray-900">{title.toUpperCase()}</h5>
        </div>
        <p className="block  text-sm text-gray-500 leading-normal font-light mb-4">{source}</p>
        <div>
          <a
            href="#"
            className="text-slate-800 font-semibold text-sm hover:underline flex items-center"
          >
            Learn More
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="ml-2 h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </a>
        </div>
      </div>
      <div className="group relative w-full max-w-md bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
        <button
          onClick={() => onDelete(name)}
          className="hidden group-hover:block absolute top-2 right-2 text-red-500 cursor-pointer"
          aria-label={`Delete ${title}`}
        >
          <Trash2 size={20} />
        </button>
        <div className="p-6 flex mr-8 ">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <div className={`w-12 h-12  rounded-lg flex items-center justify-center`}>
                {/* <CIcon icon={icon} size="xl" className="text-white " /> */}
                <image src={API_BASE_URL + icon} alt={title} className="w-12 h-12" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{title.toUpperCase()}</h3>
                <p className="text-sm text-gray-500 ">{source}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-end my-4 mr-4 ">
          {status === 1 ? <ApprovedButton /> : <PendingButton />}
        </div>
        <div className=" border-t border-gray-200">
          <div className="flex justify-end mx-3 p-4">
            <Link to={`/certificationDetail/${name}`}>
              <button className="text-blue-600 hover:text-blue-800 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200">
                Open
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default SystemCard
