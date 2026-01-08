import ComponentsAuthRegisterForm from '@/components/auth/components-auth-register-form';
import { GoToSvgblue } from '@/components/GlobalSvg';
import IconFacebookCircle from '@/components/icon/icon-facebook-circle';
import IconGoogle from '@/components/icon/icon-google';
import IconInstagram from '@/components/icon/icon-instagram';
import IconTwitter from '@/components/icon/icon-twitter';
import GoodByeHandsvg from '@/components/icon/signout/GoodByeHandsvg';
import LanguageDropdown from '@/components/language-dropdown';
import { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';

export const metadata: Metadata = {
    title: 'Register Cover',
};

const CoverRegister = () => {
    return (
        <div>
            <div className="absolute inset-0">
                <img src="/books/assets/images/auth/bg-gradient.png" alt="image" className="h-full w-full object-cover" />
            </div>
            <div className="relative flex min-h-screen items-center justify-center bg-[url(/books/assets/images/auth/map.png)] bg-cover bg-center bg-no-repeat px-6 py-10 dark:bg-[#060818] sm:px-16">
                <img src="/books/assets/images/auth/coming-soon-object1.png" alt="image" className="absolute left-0 top-1/2 h-full max-h-[893px] -translate-y-1/2" />
                <img src="/books/assets/images/auth/coming-soon-object2.png" alt="image" className="absolute left-24 top-0 h-40 md:left-[30%]" />
                <img src="/books/assets/images/auth/coming-soon-object3.png" alt="image" className="absolute right-0 top-0 h-[300px]" />
                <img src="/books/assets/images/auth/polygon-object.svg" alt="image" className="absolute bottom-0 end-[28%]" />
                <div className="relative flex w-full max-w-[1502px] flex-col justify-between overflow-hidden rounded-md bg-white/60 backdrop-blur-lg dark:bg-black/50 lg:min-h-[758px] lg:flex-row lg:gap-10 xl:gap-0">
                    <div className="relative hidden w-full items-center justify-center bg-auth p-5 lg:inline-flex lg:max-w-[835px] xl:-ms-28 ltr:xl:skew-x-[14deg] rtl:xl:skew-x-[-14deg]">
                        <div className="absolute inset-y-0 w-8 from-primary/10 via-transparent to-transparent xl:w-16 ltr:-right-10 ltr:bg-gradient-to-r ltr:xl:-right-20 rtl:-left-10 rtl:bg-gradient-to-l rtl:xl:-left-20"></div>
                        <div className="ltr:xl:-skew-x-[14deg] rtl:xl:skew-x-[14deg]">
                            <div className="flex items-start gap-3">
                                <Link href="/" className="ms-10 block w-6 lg:w-10">
                                    <img src="/books/assets/images/logomini-white.svg" alt="Logo" className="w-full object-contain" />
                                </Link>
                                <h1 className="mt-1 font-joseph text-2xl font-bold text-white md:text-5xl">BryxoOne</h1>
                            </div>
                            <div className="mt-14 hidden w-full max-w-[430px] lg:block">
                                <img src="/books/assets/images/auth/singoutimage.webp" alt="Cover Image" className="w-full max-w-[350px] object-contain" />
                            </div>
                        </div>
                    </div>
                    <div className="relative flex w-full flex-col items-center justify-center gap-6 px-4 pb-16 pt-6 sm:px-6 lg:max-w-[667px]">
                        <div className="flex w-full max-w-[440px] items-center gap-2 lg:absolute lg:end-6 lg:top-6 lg:max-w-full">
                            <Link href="/" className="block w-8 lg:hidden">
                                <img src="/books/assets/images/logo.svg" alt="Logo" className="mx-auto w-10" />
                            </Link>
                            <LanguageDropdown className="ms-auto w-max" />
                        </div>
                        <div className="flex flex-col items-center justify-center gap-4 text-center">
                            <GoodByeHandsvg className="text-primary" />
                            <h2 className="font-nunito text-2xl font-semibold md:text-4xl">Goodbye for now!</h2>
                            <p className="mx-auto max-w-[550px] text-center font-nunito">
                                You've successfully signed out on this device.
                                <br />
                                <br />
                                Sign back in to access your favorite apps, stay on top of your tasks, and get work done seamlessly with BryxoOne.
                                <br />
                                <br />
                                Your productivity is just a login away!
                            </p>
                            <button type="button" className="btn btn-primary md:mt-8">
                                Sign back in
                            </button>
                        </div>
                        {/* <ComponentsAuthRegisterForm /> */}
                        <p className="absolute bottom-6 w-full text-center dark:text-white">
                            © {new Date().getFullYear()}, Bryxo. All Rights Reserved.{' '}
                            <Link href={'/'} className="inline-flex items-center gap-1 text-primary">
                                Privacy Policy {GoToSvgblue}
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoverRegister;
