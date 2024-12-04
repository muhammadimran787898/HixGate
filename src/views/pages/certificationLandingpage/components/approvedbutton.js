import React from 'react'

const Approvedbutton = () => {
  return (
    <div className="h-[21.85px] pl-[5.78px] pr-[7.71px] py-[1.93px] mix-blend-multiply bg-[#ecfcf2] rounded-2xl !border border-[#aaefc6] justify-start items-center gap-[3.85px] inline-flex">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#057647]"
        width="18"
        height="18"
        viewBox="0 0 24 24"
      >
        <path fill="currentColor" d="m10.5 16.2l-4-4l1.4-1.4l2.6 2.6l5.6-5.6l1.4 1.4l-7 7Z" />
      </svg>
      <div className="text-center text-[#057647]  text-xs font-medium font-['Inter'] leading-[18px]">
        Approved
      </div>
    </div>
  )
}

export default Approvedbutton
