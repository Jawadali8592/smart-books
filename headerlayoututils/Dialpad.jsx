
import { useState } from 'react';
import Dropdown2 from '@/components/dropdown2'
import React from 'react'
import { DailSvg, DailSvgwhite } from '@/components/GlobalSvg';
import { cross, dro, hash, phone, star } from './SVG';

export default function Dialpad() {

    const [number, setNumber] = useState('');
  const [isCalling, setIsCalling] = useState(false);

  const handleNumberClick = (digit) => {
    if (number.length < 15) { // Limit the number length
      setNumber((prev) => prev + digit);
    }
  };

  const handleDelete = () => {
    setNumber((prev) => prev.slice(0, -1));
  };

  const handleCall = () => {
    if (number) {
      setIsCalling(true);
    }
  };

  const handleEndCall = () => {
    setIsCalling(false);
    setNumber('');
  };
  return (
    <Dropdown2
    button={
        <button  className="relative hidden rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:hover:bg-dark/60 sm:block">
        <div className="cursor-pointer dark:hidden"> {DailSvg}</div>
        <div className="hidden cursor-pointer dark:block">{DailSvgwhite}</div>
    </button>
    }
    >


<div className="absolute -right-36">
      {!isCalling ? (
        <div className="w-[300px] bg-white rounded-lg p-2 shadow-lg">
          <div className='flex justify-between items-center mt-2'>

          <div className='flex items-center'>
                <h2 className='text-[12px] font-semibold text-[#888EA8]'>+4420805...</h2>
                <h2>{dro}</h2>
            </div>
            <div>
            via
            </div>

            <div className='flex items-center'>
                <h2 className='text-[12px] font-semibold text-[#888EA8]'>This Device</h2>
                <h2>{dro}</h2>
            </div>

          </div>
          <div className="text-center text-gray-500 text-sm mb-4 mt-4">Enter Name or Number</div>
          <div className="text-center text-lg font-semibold mb-4">{number || 'Enter Name or Number'}</div>

          {/* Dial Pad */}
          <div className="grid grid-cols-3 px-5 gap-4 mb-4">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9,"*", 0, "#"].map((digit) => (
              <button
                key={digit}
                onClick={() => handleNumberClick(digit)}
                className="w-16 h-16 flex items-center justify-center border border-black rounded-full text-[24px] font-semibold text-black hover:bg-gray-100"
              >
                {digit}
              </button>
            ))}

            <div>
                
            </div>
            <button
              onClick={handleCall}
              className="w-16 h-16 flex items-center justify-center rounded-full bg-[#34C85A] "
            >
              {phone}
            </button>
            <button
              onClick={handleDelete}
              className="w-16 h-16 flex items-center justify-center  rounded-full text-2xl text-gray-700"
            >
              {cross}
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center  mt-4">
           
          
          </div>
        </div>
      ) : (
        <div className="w-[300px] h-[500px]  bg-dialgrad grid grid-rows-2 justify-center items-end  rounded-lg shadow-lg p-4">
         <div>
         <div className=" text-[18px] font-semibold mb-2 text-white text-center">Ringing...</div>
         <div className="text-white text-[18px] text-center  font-semibold">{number}</div>
         </div>
          <button
            onClick={handleEndCall}
            className="w-16 h-16 flex items-center mx-auto justify-center rounded-full bg-[#EC563C] "
          >
            {phone}
          </button>
        </div>
      )}
    </div>




    </Dropdown2>
  )
}
