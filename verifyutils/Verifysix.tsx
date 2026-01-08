
"use client"
import { useState } from 'react'
import React from 'react'
import { arrowleft, verifyfive, verifyfour, verifysix } from './svgcomponent/verifysvgs'
import OTPInputs from '@/books-utilities/components/global/Verify/OTPInputs'
import Textsvg from './svgcomponent/Textsvg'
import { usePathname, useRouter } from 'next/navigation';
import Messagesvg from './svgcomponent/Messagesvg'
export default function Verifysix({step}) {
  const [pass_open, setPass_open] = useState(false);
  const [otp, setOtp] = useState(new Array(4).fill(""));

  const router = useRouter();
  const pathname = usePathname();

  const handleStartClick = () => {
      if (step === '6') {
          router.push(pathname + '?step=7');
      } else {
          console.log(`Current step is: ${step}`);
      }
  };
 
  return (
    
    <div>
    <div className="mb-10">
      <div className="flex justify-center">{verifysix}</div>
      <div className="">
        <h3 className="mt-7 text-center text-[24px] font-semibold">
        Verification Code Sent
        </h3>
        <div className="text-[18px] font-light max-w-[450px] w-fit mx-auto text-center mt-4">
        We’ve sent a code to your WhatsApp number. 
        Enter it below to verify your identity.
        </div>
      </div>
    </div>

    <div className="mb-8 mt-2 max-w-[320px] mx-auto">
      <OTPInputs setPass_open={setPass_open} setOtp={setOtp} otp={otp} />
    </div>

    <button
      onClick={handleStartClick}
      className="bg-primary flex justify-center p-2 px-12 mx-auto rounded-[6px] text-white"
    >
      Verify Now
    </button>

    <p className="text-[20px] font-semibold text-primary text-center mt-10">
      59s
    </p>

    <div
      className="flex items-center gap-2 justify-center mt-4 cursor-pointer"
      
    >
      {arrowleft}
      <p className="text-[18px] text-primary">Change Phone number</p>
    </div>
    <h2 className="text-[14px] text-center mt-5">Choose another method:</h2>

    <div className="w-fit flex justify-center gap-6 items-center mx-auto mt-10">

    <button  className='border-[1px] p-2 px-6 flex gap-3 items-center hover:text-primary rounded-[6px]'>
            <Messagesvg/>
            Send via Text
        </button>

      <button className="border-[1px] p-2 px-6 flex gap-3 items-center hover:text-primary rounded-[6px]">
        <Textsvg />
        Call me
      </button>

    </div>
  </div>
   
  )
}
