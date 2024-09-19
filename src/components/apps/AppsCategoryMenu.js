import React, { useState, useEffect } from 'react'
import { appCategories } from '../../dummyData/dummyData'
import { ChevronUp, ChevronDown } from 'lucide-react'

const AppsCategoryMenu = ({ onCategorySelect }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [filteredCategories, setFilteredCategories] = useState(appCategories)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const filtered = appCategories.filter((category) =>
      category.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    setFilteredCategories(filtered)
    setIsOpen(searchTerm.length > 0 || isOpen)
  }, [searchTerm])

  const handleCategoryClick = (category) => {
    setActiveCategory(category)
    onCategorySelect(category)
    setIsOpen(false)
    setSearchTerm('')
  }

  const toggleDropdown = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className="sticky top-0 z-50 bg-white rounded-lg shadow-md">
      <div className="p-2">
        <input
          type="text"
          placeholder="Search categories"
          className="w-full p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-300"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="md:hidden mt-2">
          <button
            onClick={toggleDropdown}
            className="w-full p-2 bg-[#176BB0] text-white rounded-md flex justify-between items-center"
          >
            {activeCategory}
            {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>
      </div>
      <div className={`md:block ${isOpen || searchTerm ? 'block' : 'hidden'}`}>
        <div className="max-h-60 md:max-h-full overflow-y-auto custom-scrollbar bg-white">
          {filteredCategories.map((category) => (
            <div
              key={category}
              className={`p-2 cursor-pointer transition-colors duration-200 ${activeCategory === category
                ? 'bg-[#176BB0] text-white'
                : 'hover:bg-purple-100'
                }`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AppsCategoryMenu