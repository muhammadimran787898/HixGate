import React from 'react'
import Pendingbutton from './pendignbutton'
import Approvedbutton from './approvedbutton'
import { Link } from 'react-router-dom'

const Card = () => {
  return (
    <div>
      <div className="w-[335px] h-[183px] bg-white rounded-xl border border-[#eaecf0] flex-col justify-start items-start inline-flex">
        <div className="flex  self-stretch grow shrink basis-0 p-[22.61px] flex-col justify-start items-start gap-[22.61px] ">
          <div className="justify-start items-center gap-3 inline-flex">
            <div className="p-[3px] justify-start items-center gap-2.5 flex" />
            <div className="flex-col justify-start items-start gap-[3px] inline-flex">
              <div className="w-[194px] justify-start items-start gap-[7.54px] inline-flex">
                <div className="grow shrink basis-0 h-[23px] justify-start items-center gap-[11.30px] flex">
                  <div className="grow shrink basis-0 text-[#0f1728] text-[15.07px] font-semibold font-['Inter'] leading-snug">
                    Lab Management System
                  </div>
                </div>
              </div>
              <div className="w-[85px] text-[#475466] text-[13.19px] font-normal font-['Inter'] leading-[18.84px]">
                Purchased
              </div>
            </div>
          </div>
          <div className="flex justify-end w-full ">
            <Pendingbutton />
            <Approvedbutton />
          </div>
        </div>

        <div className="self-stretch h-[50.08px] pb-[15.07px] flex-col justify-start items-center gap-[15.07px] flex border-t border-[#eaecf0]">
          <div className="self-stretch px-[22.61px] justify-end items-center gap-[15.07px] inline-flex pt-[15.07px]">
            <div className="grow shrink basis-0 h-[19px] justify-end items-center gap-[11.30px] flex">
              <div className="justify-center items-center gap-[7.54px] flex">
                <div className="text-[#2c7be5] text-[13.19px] font-semibold font-['Inter'] leading-[18.84px]">
                  <Link to="/certificationDetail/:id">Open</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Card
