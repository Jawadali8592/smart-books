'use client';
import IconMail from '@/components/icon/icon-mail';
import IconUser from '@/components/icon/icon-user';
import Link from 'next/link';
// import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import IconInstagram from '../icon/icon-instagram';
import IconFacebookCircle from '../icon/icon-facebook-circle';
import IconTwitter from '../icon/icon-twitter';
import IconGoogle from '../icon/icon-google';

const ComponentsAuthRegisterForm = () => {
    // const router = useRouter();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data: any) => {
        console.log(data); // You can handle form submission here
        // router.push('/');
    };
    const [form, setForm] = useState(1);

    return (
        <div className="w-full max-w-[440px] lg:mt-16">
            <div className="mb-8">
                <h1 className="text-center text-3xl font-extrabold uppercase !leading-snug text-auth md:text-4xl">
                    signup with <br />
                    Bryxo Identity
                </h1>
            </div>
            {form === 1 && (
                <>
                    <p className="mt-4 text-center text-base font-bold leading-normal text-white-dark">
                        Bryxo Identity is our single sign-on platform. You will be directed to id.bryxo.one to signup.{' '}
                    </p>{' '}
                    <button
                        type="button"
                        onClick={() => {
                            setForm(2);
                        }}
                        className="btn !mt-6 w-full border-0 bg-auth uppercase text-white shadow-[0_10px_20px_-10px_rgba(67,97,238,0.44)]"
                    >
                        Continue to signup
                    </button>
                    <p className="mt-6  text-center text-base font-bold lg:text-left">
                        If you have any questions about our login process, please view our{' '}
                        <Link href={'/'} className="text-primary">
                            support page.
                        </Link>
                    </p>
                    <p className="mt-6 text-center text-base font-bold text-primary">
                        <Link href={'/'}>Edit Cookies </Link>|<Link href={'/'}> Bryxo Identity</Link>
                    </p>
                </>
            )}
            {form === 2 && (
                <>
                    <p className="mt-4 text-center text-base font-bold leading-normal text-white-dark">Hey 👋 Let's start with your email address</p>{' '}
                    <form className="space-y-5 dark:text-white" onSubmit={handleSubmit(onSubmit)}>
                        <div>
                            <label htmlFor="Email">Email</label>
                            <div className="relative text-white-dark">
                                <input
                                    id="Email"
                                    type="email"
                                    placeholder="Enter Email"
                                    className="form-input ps-10 placeholder:text-white-dark"
                                    {...register('email', {
                                        required: 'Email is required',
                                        pattern: {
                                            value: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
                                            message: 'Please enter a valid email address',
                                        },
                                    })}
                                />
                                <span className="absolute start-4 top-1/2 -translate-y-1/2">
                                    <IconUser fill={true} />
                                </span>
                                {errors.email && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.email?.message as string} {/* Ensure the message is cast to a string */}
                                    </p>
                                )}
                            </div>
                        </div>

                        <button type="submit" className="btn !mt-6 w-full border-0 bg-auth uppercase text-white shadow-[0_10px_20px_-10px_rgba(67,97,238,0.44)]">
                            Sign Up
                        </button>
                    </form>
                    <div className="relative my-7 text-center md:mb-9">
                        <span className="absolute inset-x-0 top-1/2 h-px w-full -translate-y-1/2 bg-white-light dark:bg-white-dark"></span>
                        <span className="relative bg-white px-2 font-bold uppercase text-white-dark dark:bg-dark dark:text-white-light">or</span>
                    </div>
                    <div className="mb-10 md:mb-[60px]">
                        <ul className="flex justify-center gap-3.5 text-white">
                            <li>
                                <Link href="#" className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-auth p-0 transition hover:scale-110">
                                    <IconInstagram />
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-auth p-0 transition hover:scale-110">
                                    <IconFacebookCircle />
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-auth p-0 transition hover:scale-110">
                                    <IconTwitter fill={true} />
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-auth p-0 transition hover:scale-110">
                                    <IconGoogle />
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="text-center dark:text-white">
                        Already have an account ?&nbsp;
                        <Link href="/auth/cover-login" className="uppercase text-primary underline transition hover:text-black dark:hover:text-white">
                            SIGN IN
                        </Link>
                    </div>
                </>
            )}
        </div>
    );
};

export default ComponentsAuthRegisterForm;
