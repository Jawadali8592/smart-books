import { moduleclose } from '@/books-utilities/components/global/SVGS/AllSvgs'
import React from 'react'

export default function SidebarEdit({setIsSidebarOpen}) {
  return (
    <div>


<div className='flex justify-between items-center  bg-[#FBFBFB] p-3'> 
<h2 className='text-[18px] font-medium'>Log Note</h2>


<div onClick={()=>setIsSidebarOpen(false)} className='cursor-pointer p-1 '>{moduleclose}</div>

</div>



<div className='p-4'>

<div className='flex items-center gap-2 mt-5 mx-3'>
<h2 className='text-[14px] font-semibold'>For</h2>

<h3 className='border rounded-[6px] text-primary text-[14px] font-semibold  p-2 w-fit bg-[#4361EE12]'>sanwal ansari and 1 record</h3>
</div>




<div className='border-t w-full mt-6'/>


<div>
<input type="checkbox" className="form-checkbox outline-primary w-4 h-4" defaultChecked />

<div>

<h2>Create a To-do</h2>

</div>

</div>



</div>


   
    </div>
  )
}
