'use client';
import axios from 'axios';
import { toast } from 'sonner';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import React, { useEffect, useMemo, useCallback, useState } from 'react';
import OTPInputs from '../global/Verify/OTPInputs';
// import  from '@/components/(theme)/global/ReactPhoneInput';
import { Verified } from '../global/SVGS/AllSvgs';
import { resendCode } from '../global/SVGS/AllSvgs';

import ReactPhoneInput from '@/components/global/ReactPhoneInput';
import { verify_otp, check_verification, generate_otp } from '@/books-utilities/utils/paths/Backend_paths';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import IconX from '@/components/icon/icon-x';
import { cross, failed, step1svg, verified } from './VerifySvgs';

const VerifyOtp = ({ state, setState, isCheckNumberVerified, setisCheckNumberVerified, statePhoneNumber }) => {
    const {
        register,
        handleSubmit,
        watch,
        getValues,
        setValue,
        reset,
        formState: { errors },
    } = useForm();
    const [step, setStep] = useState(0);
    const phoneNumber = watch('phoneNumber');
    const [isloading, setIsloading] = useState(false);
    const [isPending, setisPending] = useState(false);
    const [pass_open, setPass_open] = useState(false);
    const [otp, setOtp] = useState(new Array(4).fill(''));
    const [backupContactNumber, setBackupContactNumber] = useState(null);
    const [termsChecked, setTermsChecked] = useState(false);
    const [privacyChecked, setPrivacyChecked] = useState(false);
    const isButtonEnabled = termsChecked && privacyChecked;

    const [timer, setTimer] = useState(59); // 59 seconds countdown
    const [timerActive, setTimerActive] = useState(true);

    const [verificationStatus, setVerificationStatus] = useState('success');

    // Timer effect
    useEffect(() => {
        let interval = null;

        if (timerActive && timer > 0) {
            interval = setInterval(() => {
                setTimer((prevTimer) => prevTimer - 1);
            }, 1000);
        } else if (timer === 0) {
            setTimerActive(false);
            clearInterval(interval);
        }

        return () => clearInterval(interval);
    }, [timer, timerActive]);

    const handleResend = async () => {
        try {
            // Reset timer and activate it
            setTimer(59);
            setTimerActive(true);

            // Reuse the same logic from sendOtp
            const userSession = await loggeduser();
            let user_id = userSession?.user?.id;
            const response = await axios.post(`${process.env.CONSOLE_BACKEND_URL}${generate_otp}`, { phoneNumber, user_id });

            if (response?.data?.success) {
                toast.success('OTP resent successfully!');
                if (response?.data?.msg?.phoneNumber) {
                    setBackupContactNumber(response?.data?.msg?.phoneNumber);
                }
            }
        } catch (error) {
            toast.error(error?.response?.data?.msg || 'Failed to resend OTP');
        }
    };
    const sendOtp = async (data) => {
        try {
            setIsloading(true);
            const userSession = await loggeduser();
            let user_id = userSession?.user?.id;
            const response = await axios.post(`${process.env.CONSOLE_BACKEND_URL}${generate_otp}`, { phoneNumber, user_id });

            if (response?.data?.success) {
                setStep(2);
                toast.success('OTP sent!');
                if (response?.data?.msg?.phoneNumber) {
                    setBackupContactNumber(response?.data?.msg?.phoneNumber);
                }

                // Start the timer when OTP is sent
                setTimer(59);
                setTimerActive(true);
            }
        } catch (error) {
            if (error?.response?.data?.verified) {
                setisCheckNumberVerified(true);
                setState(false);
                toast.success(error?.response?.data?.msg);
            } else {
                toast.error(error?.response?.data?.msg || error?.response?.data?.message || 'something went wrong');
            }
        } finally {
            setIsloading(false);
        }
    };

    useEffect(() => {
        setValue('phoneNumber', statePhoneNumber);
    }, [statePhoneNumber]);

    const verifyOtp = async () => {
        try {
            setisPending(true);
            const userSession = await loggeduser();
            let user_id = userSession?.user?.id;
            const response = await axios.post(`${process.env.CONSOLE_BACKEND_URL}${verify_otp}`, { phoneNumber, otp: otp.join(''), user_id: user_id });

            if (response?.data?.success) {
                setStep(3);
                setVerificationStatus('success');
                setisCheckNumberVerified(true);
                if (response?.data?.success.message) {
                    toast.success(response?.data?.success?.message);
                }
            }
        } catch (error) {
            console.log(error?.response?.data?.msg);
            toast.error(error?.response?.data?.msg);
            setStep(3); // Move to step 3 even on failure
            setVerificationStatus('failed'); // Set status to failed
        } finally {
            setisPending(false);
        }
    };

    useEffect(() => {
        document.body.style.overflow = state ? 'hidden' : 'visible';
    }, [state, isCheckNumberVerified]);

    const verifiedSvg = useMemo(() => <div className="mb-20 flex justify-center">{Verified}</div>, []);

    const closeModal = () => {
        setState(false);
    };

    return (
        <div className={` ${state ? 'fixed' : 'hidden'} inset-0 z-50 flex items-center justify-center bg-[#232323E6] `}>
            <div className=" flex h-[450px] w-full  max-w-[350px] rounded-[12px] dark:bg-black bg-white p-4 ">
                {/* <span onClick={closeModal} className="absolute right-5 top-5 cursor-pointer text-lg text-black">
                    <IconX className="h-7 w-7 font-bold text-danger" />
                </span> */}
                {/* <div className="w-full">{step < 3 && <Image src={'/assets/otp.webp'} width={500} height={500} alt="OTP BRYXO SMARTS BOOK" className="m-auto h-auto w-[100%] md:w-[90%]"></Image>}</div> */}

                {step == 0 ? (
                    <div className="relative w-full text-center ">
                        <div onClick={closeModal} className="absolute -top-2 right-0 cursor-pointer">
                            {cross}
                        </div>

                        <h2 className="mt-3 text-[18px] font-semibold dark:text-dark-light">Verify your phone number</h2>

                        <p className="mt-1 text-[14px] text-[#667085] dark:text-dark-light">
                            This helps us ensure security and prevent <br />
                            spam.
                        </p>

                        <div className="mx-auto  w-fit">{step1svg}</div>

                        <div className="absolute bottom-0 w-full">
                            <button onClick={() => setStep(1)} className="btn btn-primary w-full ">
                                Start
                            </button>
                        </div>
                    </div>
                ) : step == 1 ? (
                    <div>
                        {/* <div className="mb-6">
                            <h3 className="text-md mb-2 text-center md:text-2xl">Enter Your Mobile Number</h3>
                            <p className="md:text-md text-center text-sm">We Will send you a verification code on your number to confirm its you.</p>
                        </div> */}

                        <form onSubmit={handleSubmit(sendOtp)}>
                            <div className="relative h-[420px] ">
                                <h2 className="mt-1 text-center text-[18px] font-semibold dark:text-dark-light">Enter your Phone Number</h2>

                                <p className="mt-1 text-center text-[14px] text-[#667085] dark:text-dark-light">We'll send a verification code to this number.</p>

                                <label className="mt-4 text-start text-[14px] font-medium dark:text-dark-light" >Phone number</label>

                                <div className="">
                                    <ReactPhoneInput
                                        label_style={'text-[#3f3f3f] text-[12px] dark:text-dark-light font-[400]'}
                                        name={'phoneNumber'}
                                        errors={errors}
                                        register={register}
                                        watch={watch}
                                        setValue={setValue}
                                        disabled={true}
                                        validation={true}
                                        className={''}
                                        placeholder={'Enter Phone Number*'}
                                    />
                                </div>

                                <div>
                                    <div className="mt-4">
                                        <label className="inline-flex cursor-pointer">
                                            <input type="checkbox" className="peer form-checkbox h-[18px] w-[18px]" checked={termsChecked} onChange={(e) => setTermsChecked(e.target.checked)} />
                                            <span className="ml-2 text-[12px] font-medium dark:text-dark-light peer-checked:text-primary">I have read and agreed to the terms and conditions</span>
                                        </label>
                                    </div>

                                    <div className="mt-3">
                                        <label className="inline-flex cursor-pointer">
                                            <input type="checkbox" className="peer form-checkbox h-[18px] w-[18px]" checked={privacyChecked} onChange={(e) => setPrivacyChecked(e.target.checked)} />
                                            <span className="ml-2 text-[12px] font-medium dark:text-dark-light peer-checked:text-primary">I have read and agreed to the Privacy Policy</span>
                                        </label>
                                    </div>
                                </div>

                                <div className="absolute bottom-0 w-full">
                                    <button
                                        className={`btn w-full shadow-none ${isButtonEnabled ? 'btn-primary' : 'btn-disabled btn-primary'}`}
                                        disabled={isloading || !phoneNumber || !isButtonEnabled}
                                    >
                                        {isloading ? 'Sending...' : 'Next'}
                                    </button>

                                    {/* <div className="flex items-start justify-center">
                                <button type="submit" disabled={isloading || !phoneNumber} className="rounded-md bg-blue px-12 py-2 text-sm font-[400] text-[#FFF] disabled:cursor-not-allowed">
                                    {isloading ? 'Sending...' : 'Next'}
                                </button>
                            </div> */}

                                    <div onClick={() => setState(false)} className="btn mt-3 w-full cursor-pointer shadow-none">
                                        Cancel
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                ) : step == 2 ? (
                    <div className="relative h-[420px] w-full">
                        {/* <div className="mb-10">
                            <div className="mb-2 flex items-center justify-center gap-2">
                                <h3 className="text-md text-center md:text-2xl">Verify your phone</h3>

                                <div className="group relative w-fit cursor-pointer">
                                    {resendCode}
                                    <div className="fixed left-1/2 top-[-100px] z-50 w-96 -translate-x-1/2 transform rounded-xl bg-white px-3 py-2 opacity-0 shadow-md transition-all duration-300 group-hover:top-[20px] group-hover:opacity-100">
                                        <p className="text-xs">
                                            Please call at <strong>020 8038 7736</strong> if you are facing trouble with the verification process.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <p className="md:text-md text-center text-sm">Enter verification code sent to your phone.</p>
                        </div>

                        <div className="mb-8">
                            <OTPInputs setPass_open={setPass_open} setOtp={setOtp} otp={otp} />
                        </div>

                        <div className="m-auto mb-16 flex w-fit cursor-pointer items-center justify-center gap-2">
                            <h4 className="text-lg text-[#2D2D63]">Resend Code</h4>
                            <span className="block w-fit">{resendCode}</span>
                        </div> */}

                        <h2 className="mt-1 text-center text-[18px] font-semibold">Please check your phone.</h2>
                        <h3 className="mt-1 text-center text-[14px] font-medium text-[#667085]"> We've sent a code to {phoneNumber || backupContactNumber || 'your phone'}</h3>

                        <div className="mx-auto  mt-2 max-w-[320px]">
                            <OTPInputs setPass_open={setPass_open} setOtp={setOtp} otp={otp} />
                        </div>

                        <div className="-mt-4 text-center">
                            {timerActive ? (
                                <p className="text-sm text-gray-600 ">
                                    Resend in <span className="text-blue-600">{timer}s</span>
                                </p>
                            ) : (
                                <p className="text-sm text-[#667085]">
                                    Didn't get a code?{' '}
                                    <button onClick={handleResend} className="underline hover:text-primary">
                                        Click to resend
                                    </button>
                                    .
                                </p>
                            )}
                        </div>

                        <h3
                            className="mt-6 cursor-pointer text-center text-[14px] font-semibold text-primary"
                            onClick={() => {
                                setStep(0);
                                setState(false);
                            }}
                        >
                            Update phone number or delivery method
                        </h3>

                        <div className="absolute bottom-0 w-full">
                            <button
                                onClick={() => {
                                    if (step === 3) {
                                        setState(false);
                                    } else {
                                        verifyOtp();
                                    }
                                }}
                                disabled={step === 1 && !phoneNumber}
                                className={`btn btn-primary w-full disabled:cursor-not-allowed ${step == 3 ? 'mb-32' : 'mb-0'}`}
                            >
                                {isPending ? 'Verifying...' : step === 2 ? 'Verify' : 'Continue'}
                            </button>

                            <div onClick={() => setState(false)} className="btn mt-3 w-full cursor-pointer shadow-none">
                                Cancel
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="relative flex h-[420px]  flex-col items-center justify-between pt-4">
                        <div className="flex flex-col items-center">
                            {verificationStatus === 'success' ? verified : failed}

                            <h2 className="mt-6 text-center text-[18px] font-semibold">{verificationStatus === 'success' ? 'Phone Number Verified' : 'Verification Failed'}</h2>

                            <p className="mt-2  text-center text-[14px] text-[#667085]">
                                {verificationStatus === 'success'
                                    ? "Your mobile number has been successfully verified. You're all set to continue!"
                                    : 'The code may have expired or been entered incorrectly'}
                            </p>
                        </div>

                        <div className=" w-full">
                            <button
                                onClick={() => {
                                    setState(false);
                                    setStep(0);
                                }}
                                className="btn btn-primary w-full"
                            >
                                Continue
                            </button>
                        </div>
                    </div>
                )}

                {/* <div>
                    {step > 1 && (
                        <button
                            onClick={() => {
                                if (step === 3) {
                                    setState(false);
                                } else {
                                    verifyOtp();
                                }
                            }}
                            disabled={step === 1 && !phoneNumber}
                            className={`rounded-md bg-blue px-12 py-2 text-sm font-[400] text-[#FFF] disabled:cursor-not-allowed ${step == 3 ? 'mb-32' : 'mb-0'}`}
                        >
                            {isPending ? 'Verifying...' : step === 2 ? 'Verify' : 'Continue'}
                        </button>
                    )}
                </div> */}
            </div>
        </div>
    );
};

export default VerifyOtp;
