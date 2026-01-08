import React from 'react'
import { verifytwo } from './svgcomponent/verifysvgs'
import Textsvg from './svgcomponent/Textsvg'
import Messagesvg from './svgcomponent/Messagesvg'
import Whatsappsvg from './svgcomponent/Whatsappsvg'
import { usePathname, useRouter } from 'next/navigation';

export default function Verifytwo({step}) {

  const router = useRouter();
  const pathname = usePathname();

  const handleStartClick = () => {
      if (step === '2') {
          router.push(pathname + '?step=3');
      } else {
          console.log(`Current step is: ${step}`);
      }
  };

  return (
    <div>
      <div className='flex justify-center'>{verifytwo}</div>

      <h3 className='text-[24px] font-semibold mt-4 text-center'>Choose Your Preferred Verification Method</h3>
      <p className="text-[24px] font-semibold text-[#888EA8] mt-7 text-center max-w-[600px] mx-auto leading-7">Select how you'd like to receive your verification code: Text Message, Call, or WhatsApp.</p>
    
    <div className=' w-fit  flex justify-center gap-6 items-center mx-auto mt-10'>
        <button onClick={handleStartClick} className='border-[1px] p-2 px-6 flex gap-3 items-center hover:text-primary rounded-[6px]'>
            <Messagesvg/>
            Send via Text
        </button>

        <button onClick={handleStartClick} className='border-[1px] p-2 px-6 flex gap-3 items-center  hover:text-primary rounded-[6px]'>
            <Textsvg/>
            Call me
        </button>

        <button onClick={handleStartClick} className='border-[1px] p-2 px-6 flex gap-3 items-center  hover:text-primary rounded-[6px]'>
            <Whatsappsvg/>
            Send via WhatsApp
        </button>
    </div>
    
    
    </div>
  )
}
