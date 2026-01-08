import React from 'react'

export default function CalenderIconDropDown({ chidlren, position }) {
  const Links = [
    {
      name: "Today",
      value: "Today"
    },
    {
      name: "This week",
      value: "This week"
    },
    {
      name: "This month",
      value: "This month"
    },
    {
      name: "This Quarter",
      value: "This Quarter"
    },
    {
      name: "This year",
      value: "This year"
    },
    {
      name: "Yesterday",
      value: "Yesterday"
    },
    {
      name: "Previous week",
      value: "Previous week"
    },
    {
      name: "Previous month",
      value: "Previous month"
    },
    {
      name: "Previous quarter",
      value: "Previous quarter"
    },
    {
      name: "Previous year",
      value: "Previous year"
    },
    {
      name: "Custom",
      value: "Custom"
    },
  ]
  return (
    <div className='relative group/calender'>
      <div className='cursor-pointer'>
        {chidlren}
      </div>
      <div className={`${position ? "" : "absolute top-[35px] right-0"} z-[60] max-h-[300px] group-hover/calender:flex hidden overflow-y-auto scrollbar-thin px-[16px] py-[12px] flex-col gap-[6px] bg-white w-[178px] rounded-[8px] shadow-dropdown text-[#908B93] text-[14px] font-[400]`}>
        {Links.map((value, index) => (
          <span key={index} className='cursor-pointer rounded-[8px] px-[12px] py-[5px] hover:bg-pink'>
            {value?.name}
          </span>
        ))}
      </div>
    </div>
  )
}
