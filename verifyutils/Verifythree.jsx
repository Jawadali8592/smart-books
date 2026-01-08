import ReactPhoneInput from '@/components/global/ReactPhoneInput';
import React from 'react';
import { useForm } from 'react-hook-form';
import { verifythree } from './svgcomponent/verifysvgs';
import { usePathname, useRouter } from 'next/navigation';

export default function Verifythree({step}) {
    const {
        register,

        watch,

        setValue,

        formState: { errors },
    } = useForm();


    const router = useRouter();
    const pathname = usePathname();
  
    const handleStartClick = (e) => {
      e.preventDefault();
        if (step === '3') {
            router.push(pathname + '?step=4');
        } else {
            console.log(`Current step is: ${step}`);
        }
    };
  


    return (
        <div>
            <div>
                <div className="mb-6 mt-4">
                  <div className='flex justify-center'>{verifythree}</div>
                    <h3 className="text-[24px] font-semibold text-center mt-12">Verify your mobile number</h3>
                    <p className="text-[14px] font-light text-center mt-3">Enter your mobile number to receive a verification code. </p>
                </div>

                <form>
                    <div className=" max-w-[320px] w-full mx-auto">
                        <ReactPhoneInput
                            label_style={'text-[#3f3f3f] text-[12px] font-[400]'}
                            name={'phoneNumber'}
                            errors={errors}
                            register={register}
                            watch={watch}
                            setValue={setValue}
                            validation={true}
                            className={''}
                            placeholder={'Enter Phone Number*'}
                        />
                    </div>
                    <div className="flex items-start justify-center mt-[34px]">
                        <button onClick={handleStartClick} type="submit"  className="rounded-md bg-primary px-12 py-2 text-sm font-[400] text-[#FFF] disabled:cursor-not-allowed">
                        Next
                        </button>
                    </div>
                </form>
            </div>
           
        </div>
    );
}
