import React, { useState } from 'react'
import { appsData } from '../../dummyData/dummyData'
import AppCard from './AppCard'
import AppsCategoryMenu from './AppsCategoryMenu'
const AppsList = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredApps =
    selectedCategory === 'All'
      ? appsData
      : appsData.filter((app) => app.category === selectedCategory)

  return (
    <div className="flex">
      <AppsCategoryMenu onCategorySelect={setSelectedCategory} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 p-2 mx-auto max-w-7xl">
        {appsData.map((app) => (
          <AppCard
            key={app.id}
            title={app.title}
            views={app.views}
            stars={app.stars}
            description={app.description}
            category={app.category}
            bgColor={app.bgColor}
            className="transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
          />
        ))}
      </div>
    </div>
  )
}

export default AppsList
