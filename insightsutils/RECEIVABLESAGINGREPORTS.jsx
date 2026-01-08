
export default function RECEIVABLESAGINGREPORTS() {

  const head=[{text:"Customer Name"},{text:"Total (FCY)"},{text:"Current"},{text:"1-15 Days"},{text:"16-30 Days"},{text:"31-45 Days"},{text:"45 Days"},{text:"Amount"},{text:"Total"},]

 return (
   <div className='max-w-full p-4'>
<div className='flex gap-4 justify-between items-center bg-[#E0E6ED] p-2 mt-4 '>
   
{head.map((item,index)=>(
       <div key={index}>
          <h1 className='text-[14px] font-semibold'>{item.text}</h1> 
       </div>
       ))}
</div>
   
   </div>
 )
}

