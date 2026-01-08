import React from 'react';

export default function Copy() {
    return (
        <div>
            <h1 className="px-10 text-[14px]">Copy, share and refer now</h1>

            <div className="mt-3 h-[1px] w-full bg-[#E0E6ED]"></div>
            <div className="mt-4 px-10"></div>
            <p className="mt-3 px-10 text-[14px]">My entire business runs on Bryxo One. Try it out!</p>

           <div className='p-4 px-10'>
           <div className="rounded-[4px] mt-4 flex max-w-[480px] border-[1px] p-1 px-1">
                <input type="text" placeholder="https://go.zoho.com/ImF" className="form-input mb-5 border-none py-3.5   placeholder:text-white-dark sm:mb-0 sm:pe-32" />
                <button type="button" className="btn btn-gradient  whitespace-nowrap border-0 px-4  !text-[12px] text-base">
                Copy & share
                </button>
            </div>
           </div>
        </div>
    );
}
