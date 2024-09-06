import React, { useState, useEffect } from 'react'
import { appCategories } from '../../dummyData/dummyData'

const AppsCategoryMenu = ({ onCategorySelect }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [filteredCategories, setFilteredCategories] = useState(appCategories)

  useEffect(() => {
    const filtered = appCategories.filter((category) =>
      category.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    setFilteredCategories(filtered)
  }, [searchTerm])

  const handleCategoryClick = (category) => {
    // console.log(category)
    setActiveCategory(category)
    onCategorySelect(category)
  }

  return (
    <div className="h-screen  p-2 overflow-hidden flex flex-col bg-white rounded-lg">
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search"
          className="w-full p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-300"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="overflow-y-auto flex-grow custom-scrollbar">
        {filteredCategories.map((category) => (
          <div
            key={category}
            className={`p-2 rounded-md cursor-pointer transition-colors duration-200 ${
              activeCategory === category ? 'bg-[#176BB0] text-white' : 'hover:bg-purple-100'
            }`}
            onClick={() => handleCategoryClick(category)}
          >
            {category}
          </div>
        ))}
      </div>
    </div>
  )
}

export default AppsCategoryMenu
