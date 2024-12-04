import React, { useState } from 'react'

const AnimatedToggle = () => {
  const [selected, setSelected] = useState(true)

  return (
    <div className="w-1/3 max-w-sm flex flex-col  text-center">
      <div className="flex flex-col justify-start">
        <div className="relative w-auto rounded-md border h-10 bg-gray-200">
          <div className="relative w-auto h-full flex items-center">
            <div
              onClick={() => setSelected(!selected)}
              className="w-full flex justify-center  text-gray-400 cursor-pointer mx-2"
            >
              <div className="w-2.5 h-2.5 relative">
                <div className="w-2 h-2 -left-2 top-2 absolute bg-[#17b169] rounded-full" />
              </div>
              <button>Pending</button>
            </div>
            <div
              onClick={() => setSelected(!selected)}
              className="w-full flex justify-center  text-gray-400 cursor-pointer"
            >
              <button>Approved</button>
            </div>
          </div>

          <span
            className={` shadow text-sm flex items-center justify-center w-1/2 rounded h-[1.88rem]  duration-150 ease-linear top-[4px] absolute ${
              selected
                ? 'left-1 text-black font-semibold bg-white '
                : 'left-1/2 -ml-1  bg-[#176bb1] text-white'
            }`}
          >
            {selected ? 'Pedding' : 'Approved'}
          </span>
        </div>
      </div>
    </div>
  )
}

export default AnimatedToggle
