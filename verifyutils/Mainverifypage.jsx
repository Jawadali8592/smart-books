"use client"
import React, { useState } from 'react'
import Verifyone from './Verifyone'
import Verifytwo from './Verifytwo'
import Verifythree from './Verifythree'
import Verifyfour from './Verifyfour'
import Verifyfive from './Verifyfive'
import Verifysix from './Verifysix'
import Verifyseven from './svgcomponent/Verifyseven'


export default function Mainverifypage({step,text}) {


  return (
    <div>
       <div className="absolute inset-0">
        {/* <img src="/books/assets/images/auth/bg-gradient.png" alt="image" className="h-full w-full object-cover" /> */}
    </div>
    <div className="relative flex min-h-screen items-center justify-center bg-center bg-no-repeat px-6 py-10 dark:bg-[#060818] sm:px-16">
        <div className="relative w-full max-w-[870px] rounded-md bg-[linear-gradient(45deg,#fff9f9_0%,rgba(255,255,255,0)_25%,rgba(255,255,255,0)_75%,_#fff9f9_100%)] p-2 dark:bg-[linear-gradient(52.22deg,#0E1726_0%,rgba(14,23,38,0)_18.66%,rgba(14,23,38,0)_51.04%,rgba(14,23,38,0)_80.07%,#0E1726_100%)]">
            <div className="rounded-md bg-white/60 p-4 backdrop-blur-lg dark:bg-black/50 sm:p-6">
                <div className="mx-auto mt-5 w-full max-w-[950px]  ">
                  {step==1 &&  <Verifyone step={step} text={text}/>}
                   {step==2 && <Verifytwo step={step} text={text}/>}
                   {step==3 && <Verifythree  step={step} text={text}/>}
                   {step==4 && <Verifyfour  step={step} text={text}/>}
                   {step==5 && <Verifyfive  step={step} text={text}/>}
                   {step==6 && <Verifysix  step={step} text={text}/>}
                   {step==7 && <Verifyseven  step={step} text={text}/>}
                 
                </div>
            </div>
        </div>
    </div>
    </div>
  )
}
