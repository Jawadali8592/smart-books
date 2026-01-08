"use client"

import OTPInputs from '@/books-utilities/components/global/Verify/OTPInputs'
import React, { useState } from 'react'
import { arrowleft, verifyfour } from './svgcomponent/verifysvgs';
import Textsvg from './svgcomponent/Textsvg';
import Whatsappsvg from './svgcomponent/Whatsappsvg';
import { usePathname, useRouter } from 'next/navigation';

export default function Verifyfour({step}) {
    const [pass_open, setPass_open] = useState(false);
    const [otp, setOtp] = useState(new Array(4).fill(""));

    const router = useRouter();
    const pathname = usePathname();
  
    const handleStartClick = (e) => {
      e.preventDefault();
        if (step === '4') {
            router.push(pathname + '?step=5');
        } else {
            console.log(`Current step is: ${step}`);
        }
    }

    const handleStartClick2 = (e) => {
        e.preventDefault();
          if (step === '4') {
              router.push(pathname + '?step=6');
          } else {
              console.log(`Current step is: ${step}`);
          }
      }

  return (
    <div>
          <div>
            <div className="mb-10">
            <div className='flex justify-center'>{verifyfour}</div>
              <div className="">
              
                <h3 className="mt-7 text-center text-[24px] font-semibold">
                  Verify your phone
                </h3>
                  
                  <div className='text-[18px] font-light max-w-[350px] w-fit mx-auto text-center mt-4'>
                  We’ve sent a code to your mobile number. 
                  Enter it below to verify your identity.
                  </div>
                {/* <div className="relative cursor-pointer w-fit group">
                  {resendCode}
                  <div className="fixed top-[-100px] left-1/2 transform -translate-x-1/2 transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover:top-[20px] px-3 py-2 bg-white shadow-md w-96 rounded-xl z-50">
                    <p className="text-xs">
                      Please call at <strong>020 8038 7736</strong> if you are
                      facing trouble with the verification process.
                    </p>
                  </div>
                </div> */}
              </div>
              
            </div>

            <div className="mb-8 mt-2 max-w-[320px] mx-auto">
              <OTPInputs
                setPass_open={setPass_open}
                setOtp={setOtp}
                otp={otp}
              />
            </div>

            <button className='bg-primary flex justify-center p-2 px-12 mx-auto rounded-[6px] text-white'>
            Verify Now
            </button>

            <p className='text-[20px] font-semibold text-primary text-center mt-10' >
            59s
            </p>

            <div className='flex items-center gap-2 justify-center mt-4'>
                {arrowleft}
                <p className='text-[18px] text-primary '>Change Phone number</p>
            </div>
          <h2 className='text-[14px] text-center mt-5'>Choose another method:</h2>  

            <div className=' w-fit  flex justify-center gap-6 items-center mx-auto mt-10'>
      

        <button onClick={handleStartClick}  className='border-[1px] p-2 px-6 flex gap-3 items-center  hover:text-primary rounded-[6px]'>
            <Textsvg/>
            Call me
        </button>

        <button onClick={handleStartClick2}  className='border-[1px] p-2 px-3 flex gap-3 items-center  hover:text-primary rounded-[6px]'>
            <Whatsappsvg/>
            Send via WhatsApp
        </button>
    </div>
          </div>
    </div>
  )
}
