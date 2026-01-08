import React from 'react';
import EditPenMail from '../console-icons/icon-edit';
import PlusMailSvg from './mailsvgs/PlusMailSvg';

const AllowedSenders = ({ IsOpen, setIsOpen }) => {
    const tableHead = [
        {
            lable: 'Email address',
            cols: 'col-span-5',
        },
        {
            lable: 'Status',
            cols: 'col-span-1',
        },

        {
            cols: 'col-span-1',
        },
    ];

    return (
        <div>
            <div className="rounded-md bg-white px-7 py-10 dark:bg-black">
                <div className="flex flex-col items-center justify-between lg:flex-row">
                    <div className="mb-4 lg:mb-0">
                        <h2 className="mb-4 text-center text-xl font-bold lg:text-start">Allowed Senders/Emails</h2>
                        <p className="text-center lg:text-start">Choose your allowed senders and email addresses</p>
                    </div>

                    <div className="flex items-center gap-5">
                        <button
                            onClick={() => setIsOpen({ ...IsOpen, AllowSenderMode: true })}
                            className="btn btn-primary justify-center gap-2"
                            // className="lg:text-md cursor-pointer rounded-lg border border-[#4361EE] bg-[#4361EE] px-4 py-2 text-xs text-white "
                        >
                            <PlusMailSvg /> Add allowed email
                        </button>
                        <button className="btn btn-outline-primary">Allow All</button>
                    </div>
                </div>

                <div className="overflow-x-scroll lg:overflow-auto">
                    <div className="mt-8 grid min-w-[1400px] grid-cols-7 gap-3 border-b border-t border-b-slate-100  border-t-slate-100 px-4 py-2 lg:min-w-[100%]">
                        {tableHead?.map((items, index) => (
                            <div className={`${items.cols}`} key={index}>
                                <span>{items.lable}</span>
                            </div>
                        ))}
                    </div>
                    <div className=" mt-4 grid min-w-[1400px] grid-cols-7 gap-3 px-4 py-2 lg:min-w-[100%] ">
                        <div className="col-span-5">
                            <span>Saanwal</span>
                        </div>

                        <div className="col-span-1">
                            <label className="relative h-6 w-12">
                                <input type="checkbox" className="custom_switch peer absolute z-10 h-full w-full cursor-pointer opacity-0" id="custom_switch_checkbox1" />
                                <span className="block h-full rounded-full bg-[#ebedf2] before:absolute before:bottom-1 before:left-1 before:h-4 before:w-4 before:rounded-full before:bg-white before:transition-all before:duration-300 peer-checked:bg-primary peer-checked:before:left-7 dark:bg-dark dark:before:bg-white-dark dark:peer-checked:before:bg-white"></span>
                            </label>
                        </div>

                        <div className="col-span-1 flex justify-center">
                            <button className="btn btn-outline-danger">Remove</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AllowedSenders;
