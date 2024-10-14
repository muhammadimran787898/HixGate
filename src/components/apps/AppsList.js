import React, { useState } from 'react'
import { appsData } from '../../dummyData/dummyData'
import AppCard from './AppCard'
import AppsCategoryMenu from './AppsCategoryMenu'
const AppsList = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredApps =
    selectedCategory === 'All'
      ? appsData
      : appsData.filter((app) => app.category.toLowerCase() === selectedCategory.toLowerCase())

  return (
    <div className="flex w-full m-auto">
      <div className="w-full sm:flex relative">
        <div className="w-full sm:w-1/6 sm:min-w-60 top-0 md:relative md:border-s-1 ">
          <AppsCategoryMenu onCategorySelect={setSelectedCategory} />
        </div>
        <div className="w-full sm:w-5/6">
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-2'>
            {filteredApps.map((app) => (
              <AppCard
                page="my_apps"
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
      </div>
    </div>
  )
}

export default AppsList
