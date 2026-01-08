"use client"
import { useState } from 'react'
import React from 'react'
import { arrowleft, verifyfive, verifyfour } from './svgcomponent/verifysvgs'
import OTPInputs from '@/books-utilities/components/global/Verify/OTPInputs'
import Textsvg from './svgcomponent/Textsvg'
import Whatsappsvg from './svgcomponent/Whatsappsvg'
export default function Verifyfive() {
  const [pass_open, setPass_open] = useState(false);
  const [otp, setOtp] = useState(new Array(4).fill(""));

    
 
  return (
    
    <div>
    <div className="mb-10">
      <div className="flex justify-center">{verifyfive}</div>
      <div className="">
        <h3 className="mt-7 text-center text-[24px] font-semibold">
        Verification Code Sent
        </h3>
        <div className="text-[18px] font-light max-w-[450px] w-fit mx-auto text-center mt-4">
        We’re calling your number now. Please answer to receive your verification code.
        </div>
      </div>
    </div>

    <div className="mb-8 mt-2 max-w-[320px] mx-auto">
      <OTPInputs setPass_open={setPass_open} setOtp={setOtp} otp={otp} />
    </div>

    <button
      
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
      <button className="border-[1px] p-2 px-6 flex gap-3 items-center hover:text-primary rounded-[6px]">
        <Textsvg />
        Call me
      </button>

      <button className="border-[1px] p-2 px-3 flex gap-3 items-center hover:text-primary rounded-[6px]">
        <Whatsappsvg />
        Send via WhatsApp
      </button>
    </div>
  </div>
   
  )
}
