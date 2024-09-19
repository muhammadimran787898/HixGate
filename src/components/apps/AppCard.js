import React, { useState } from 'react'

const AppCard = ({ title, views, stars, description, category, page }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="w-full p-6  rounded-lg shadow-md transition-all duration-300 ease-in-out bg-gray-100 h-full flex flex-col justify-between"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
        <div className="flex justify-between text-sm text-gray-600">
          <span>👁 {views}</span>
          <span>⭐ {stars}</span>
        </div>
        <p className="text-sm text-gray-700">{description}</p>
      </div>
      <div className="mt-4 min-h-10">
        {isHovered ? (
          <div className="flex justify-between space-x-2">
            <button className=" px-2 py-2 text-sm bg-blue-400 text-white rounded hover:bg-blue-600 transition-colors duration-200">
              Documentation
            </button>
            <button className=" px-4 py-2 text-sm bg-green-600 text-white rounded hover:bg-green-600 transition-colors duration-200">
              {page === 'all_apps' ? 'Launch' : 'Get'}
            </button>
          </div>
        ) : (
          <span className="inline-block px-3 py-1 text-xs rounded-full bg-green-200 text-gray-700">
            {category}
          </span>
        )}
      </div>
    </div>
  )
}

export default AppCard
