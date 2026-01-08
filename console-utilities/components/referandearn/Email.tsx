import React from 'react';

export default function Email() {
    return (
        <div>
            <h1 className="px-10 text-[14px]">Share by email</h1>

            <div className="mt-3 h-[1px] w-full bg-[#E0E6ED]"></div>
            <div className="mt-4 px-10">
                <input type="text"  placeholder='Your friend’s email' className="form-input mb-5 py-3.5 max-w-[440px]   placeholder:text-white-dark sm:mb-0 sm:pe-32" />
            </div>
            <p className='text-[14px] mt-3 px-10'>My entire business runs on Bryxo One. Try it out!</p>
           <div className='flex gap-2 mt-4 px-10'>
            <input type='checkbox'/>
           <p className='text-[14px]'>I understand the <span className='text-[#EF1262] underline'>credibility condition</span> that need to be met to receive a bonus.</p>
           
           </div>
           <div className='mt-6 flex justify-center'>
           <button type="button" className="btn btn-gradient  border-0 px-4 py-1.5 text-base !text-[12px] ">
           Send Email
                                            </button>
           </div>
         
          
        </div>
    );
}
