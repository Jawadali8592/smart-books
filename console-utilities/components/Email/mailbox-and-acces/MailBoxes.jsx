import React from 'react';
import PlusMailSvg from '../mailsvgs/PlusMailSvg';
import EMAILSVGSIDEBAR from '@/components/icon/subsidebar/EMAILSVGSIDEBAR';
import Link from 'next/link';


export default function MailBoxes({ setIsOpen, IsOpen }) {
    return (
        <div>
            <div className=" flex flex-wrap items-center justify-center gap-4 lg:flex-nowrap lg:justify-between">
                <h4 className="text-lg font-bold text-h_dark dark:text-white-light md:text-xl">Configure your own mailbox</h4>

                <button onClick={() => setIsOpen({ ...IsOpen, isPopup: true })} className="btn btn-primary justify-center gap-2">
                    <PlusMailSvg /> Add
                </button>
            </div>
            <p className="mt-2 text-white-dark">Connect to your server through your usual username and password.</p>
            <div className="group mt-4 flex w-full flex-wrap items-center justify-center gap-4 border-y p-2 hover:bg-[#F9F9F9] dark:hover:bg-dark md:px-5 lg:flex-nowrap lg:justify-between">
                <div className="flex w-full items-center justify-center gap-3 lg:justify-start">
                    <div className="rounded-full bg-primary bg-opacity-[0.07] p-2 dark:bg-dark">
                        <EMAILSVGSIDEBAR className="h-5 w-5 shrink-0" />
                    </div>
                    <div>
                        <p className="font-nunito font-semibold text-primary md:text-lg">service@tenant.bryxo.one</p>
                        <p className="text-white-dark">Hosted email</p>
                    </div>
                </div>
                <div className="invisible flex w-full items-center justify-center gap-3 group-hover:visible lg:justify-end">
                    <button type="button" className="btn btn-primary">
                        Edit
                    </button>
                    <button type="button" className="btn btn-danger">
                        Delete
                    </button>
                </div>
                <div className="flex w-full items-center justify-between gap-3 lg:pl-5">
                    <Link href={'#'} className="md:text-lg">
                        Products?
                    </Link>
                    <Link href={'#'} className="md:text-lg">
                        Status
                    </Link>
                    <Link href={'#'} className="md:text-lg">
                        Actions
                    </Link>
                </div>
            </div>
            <div className="flex w-full items-center justify-between  py-4 md:px-5">
                <div className="hidden w-full lg:flex"></div>
                <div className="hidden w-full lg:flex"></div>
                <div className="flex w-full items-center justify-between gap-3 lg:pl-5">
                    <p className="lg:pl-4">Books</p>
                    <div className="">
                        <label className="relative h-6 w-12">
                            <input type="checkbox" className="custom_switch peer absolute z-10 h-full w-full cursor-pointer opacity-0" id="custom_switch_checkbox1" />
                            <span className="block h-full rounded-full bg-[#ebedf2] before:absolute before:bottom-1 before:left-1 before:h-4 before:w-4 before:rounded-full before:bg-white before:transition-all before:duration-300 peer-checked:bg-primary peer-checked:before:left-7 dark:bg-dark dark:before:bg-white-dark dark:peer-checked:before:bg-white"></span>
                        </label>
                    </div>
                    {/* <SettingsSvg/> */}
                </div>
            </div>
        </div>
    );
}
