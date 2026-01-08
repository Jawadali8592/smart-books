import Dropdown2 from '@/components/dropdown2'
import { CircleSvg, CircleSvgwhite } from '@/components/GlobalSvg'
import React from 'react'
import { card1, card2, card3, card4, dots, drip, essent, star2, starter } from './SVG'
import Image from 'next/image'

export default function Help() {


  const data = [
    {
      title: "Help Centre",
      description: "Browse through our collection of articles, user guides, and FAQs.",
      icon: card1, // Replace with actual icon path or component
    
    },
    {
      title: "Tickets",
      description: "View your previous tickets, know their statuses and solutions.",
      icon: card2, // Replace with actual icon path or component
      
    },
    {
      title: "Meet an expert",
      description: "To assess your requirement and get a tailored demo.",
      icon: card3, // Replace with actual icon path or component
    
    },
    {
      title: "Video Tutorials",
      description: "Experience the Expedius platform through learning videos.",
      icon: card4, // Replace with actual icon path or component
    
    },
  ];



  return (
   <Dropdown2
   button={
    <button href="/" className="hidden rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:hover:bg-dark/60 lg:block">
    <div className="cursor-pointer dark:hidden"> {CircleSvg}</div>
    <div className="hidden cursor-pointer dark:block">{CircleSvgwhite}</div>
</button>
   }
   >
<div className='w-[650px]   bg-white shadow-md p-2 absolute -right-40'>


<div className='flex justify-center'>
    {dots}
    
</div>
<h2 className='font-semibold text-center mt-3'>Hi Saanwal, Have questions? Ask away!</h2>


<div className='px-20'>
<div className="relative mb-4 max-w-[650ppx] mt-3 mx-auto w-full  rounded-lg border border-gray-300 px-4 py-2 flex ">
        {<svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
<path d="M17.3866 19.092C17.7747 19.4801 18.3737 18.881 17.9856 18.5014L14.8218 15.3291C15.9319 14.1013 16.5454 12.5043 16.5429 10.8491C16.5429 7.14528 13.5309 4.1333 9.82711 4.1333C6.12331 4.1333 3.11133 7.14528 3.11133 10.8491C3.11133 14.5529 6.12331 17.5649 9.82711 17.5649C11.4976 17.5649 13.0416 16.949 14.2227 15.9281L17.3866 19.092ZM3.95418 10.8491C3.95418 7.60931 6.59493 4.97699 9.82627 4.97699C13.066 4.97699 15.6984 7.60931 15.6984 10.8491C15.6984 14.0889 13.066 16.7212 9.82627 16.7212C6.59493 16.7212 3.95418 14.0889 3.95418 10.8491Z" fill="#2D2D63"/>
</svg>}
        <input
          type="text"
          placeholder="Ask a question"
          className=" pl-10 text-gray-700 focus:outline-none max-w-[450px] w-full  rounded-lg px-4"
        />
        
       
      </div>
</div>

<div className=' flex gap-2 items-center justify-center mt-2'>
<div className='flex relative'> <Image className='flex-shrink-0 min-w-[36px]' src={"/books/images/pro1.webp"} width={36} height={36} alt=''/>
    <div className='absolute right-8 '> <Image className='flex-shrink-0 min-w-[36px]' src={"/books/images/pro2.webp"} width={36} height={36} alt=''/></div></div>
    <h3 className='text-[12px] font-semibold'>Chat to our sales team</h3>
</div>




<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 p-2">
      {data.map((item, index) => (
        <div
          key={index}
          className={`  bg-[#FAFAFA] hover:bg-[#21649C45]  flex items-end space-x-4`}
        >
          <div className='pl-4'>
            {/* Replace img src with item.icon or use an icon component */}
           {item.icon}
          </div>
          <div className='p-3'>
            <h3 className="text-[14px] font-semibold text-[#2D2D63]">{item.title}</h3>
            <p className="text-[12px]">{item.description}</p>
          </div>
        </div>
      ))}
    </div>

<div className='flex gap-5 mt-4 p-2'>
  <div className='flex items-center gap-2  w-fit p-1 px-3 text-[12px] hover:bg-[#21649C12]'>
<h2>Migration guide</h2>{drip}
  </div>
  <div className='flex items-center gap-2  w-fit p-1 px-3 text-[12px] hover:bg-[#21649C12]'>
<h2>Migration guide</h2>{drip}
  </div>
  <div className='flex items-center gap-2  w-fit p-1 px-3 text-[12px] hover:bg-[#21649C12]'>
<h2>Migration guide</h2>{drip}
  </div>
</div>



<div className='grid grid-cols-5 gap-3 mt-5 p-2'>

  <div className='col-span-3 '>
<div className='bg-[#FAFAFA] flex gap-3 p-3'>
<div className='flex-shrink-0'>{star2}</div>
<div>
<h2 className='text-[14px] text-[#252525A3]'>What’s New?</h2>
<p>
View the latest features and enhancements 
and road map.
</p>
</div>
</div>
<div className='grid grid-cols-2  gap-3 mt-4 '>
<div className='bg-[#FAFAFA]'>
 <h3>
 <div className='flex gap-3 p-2 text-[12px] justify-center items-center px-2'>Essential guides for
 your business
 <div className='flex-shrink-0'>{essent}</div></div>

 </h3>
</div>
<div className='bg-[#FAFAFA]'>
<h3>
 <div className='flex gap-3 p-2 text-[12px] justify-center items-center px-2'>Show starter guide
 <div className='flex-shrink-0'>{starter}</div></div>

 </h3>
</div>
</div>

  </div>
<div className='col-span-2'>
<Image className='w-full h-full' src={"/books/images/download.webp"} height={160} width={200} alt=''/>
</div>

</div>




</div>

   </Dropdown2>
  )
}
