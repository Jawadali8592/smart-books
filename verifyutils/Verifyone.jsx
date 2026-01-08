import React from 'react';
import { verifyone } from './svgcomponent/verifysvgs';
import { usePathname, useRouter } from 'next/navigation';
import Verifytwo from './Verifytwo';

export default function Verifyone({ step }) {
    const router = useRouter();
    const pathname = usePathname();

    const handleStartClick = () => {
        if (step === '1') {
            router.push(pathname + '?step=2');
        } else {
            console.log(`Current step is: ${step}`);
        }
    };

    return (
        <div>
            <h1 className="text-center text-[20px] font-bold">Thank you for signing up!</h1>

            <h3 className="mt-5 text-center text-[24px] font-semibold text-[#888EA8]">One last step to get started.</h3>
            <h3 className="mt-10 text-center text-[24px] font-semibold">Verify your mobile number</h3>
            <div className="mt-5 flex justify-center">{verifyone}</div>

            <h3 className="mt-6 text-center text-[24px] font-semibold text-[#888EA8]">This helps us ensure security and prevent spam.</h3>
            <div onClick={handleStartClick} className="mt-7 flex justify-center">
                {' '}
                <button className="w-fit rounded-[6px] bg-primary p-2 px-6 text-[14px] text-white ">Start</button>
            </div>
        </div>
    );
}
