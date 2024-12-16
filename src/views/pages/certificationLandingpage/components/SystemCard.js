import React from 'react'
import PendingButton from './pendignbutton'
import ApprovedButton from './approvedbutton'
import { Link } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import { Trash2 } from 'lucide-react'

const SystemCard = ({ title, status, source, icon, name, onDelete }) => {
  console.log(name, 'g')
  return (
    <>
      <div className="group relative w-[416px] max-w-md bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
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
                <CIcon icon={icon} size="xl" className="text-white bg-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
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
