import React from 'react'

export default function InviteUser() {
    return (
        <>
            <h3 className='text-[#101828] text-[16px] font-[700]'>
                Invite new user
            </h3>
            <div className='md:flex-row justify-between flex-col mt-[10px] text-[#667085] text-[16px] font-[400] flex gap-[30px] lg:gap-[80px]'>
                <p>
                    Invite a new user to collaborate in smartbooks. Whether it is your accountant, business partner, payroll manager or employee, working together in smartbooks is easy.
                </p>
                <button className='px-[16px] xs:w-fit h-fit py-[12px] rounded-[8px] border-low text-[#252525] text-[14px] whitespace-nowrap font-[400]'>
                    Invite new user
                </button>
            </div>
        </>
    )
}
