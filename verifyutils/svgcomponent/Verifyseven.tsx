import React from 'react'
import { usePathname, useRouter } from 'next/navigation';
import { verifyseven } from './verifysvgs';
import Link from 'next/link';
export default function Verifyseven(step) {

   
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
      <div className='flex justify-center'>{verifyseven}</div>

      <div className='text-[24px] font-semibold text-center mt-12'>Verification Successful</div>
      <p className='text-[14px] font-light mt-7 text-center '>Your mobile number has been successfully verified. You’re all set to proceed!</p>

      <Link href={"/"}
      
      className="bg-primary flex justify-center w-fit p-2 px-6 mx-auto rounded-[6px] text-white mt-12"
    >
      Continue
    </Link>
    </div>
  )
}
