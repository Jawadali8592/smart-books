import React from 'react'
import { noUserSvg } from '../../global/SVGS/AllSvgs'

const NoContactsMsg = () => {
  return (
    <div className="mt-10 flex flex-col items-center justify-center">
    <div className="mx-auto w-fit">{noUserSvg}</div>

    <h2 className="mt-12 text-center text-[18px] md:text-[20px] ">No Records to show</h2>
    {/* <h3 className="mb-5 mt-4 text-center text-[14px] text-[#667085]"> Start by creating your first invoice to begin managing payments and keeping track of your finances.</h3> */}

</div>
  )
}

export default NoContactsMsg