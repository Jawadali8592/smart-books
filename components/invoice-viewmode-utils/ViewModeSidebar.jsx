'use client';
import { Tab } from '@headlessui/react';
import { Fragment, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { ViewinvoiceSidebar } from '@/store/themeConfigSlice';
import PerfectScrollbar from 'react-perfect-scrollbar';
import {
    accord,
    activity,
    blackar,
    caland,
    cancel,
    clock,
    closedd,
    delsm,
    derr,
    doblearrow,
    doublearrowr,
    edit,
    edit22,
    emoji,
    girlprof,
    graydot,
    inf,
    journal,
    marked,
    openbuttonsidebar,
    pdf,
    pen,
    samalsvg,
    smald,
    smaroww,
    smmesage,
    snak,
    svvv,
    tic,
    whitesv,
} from '@/books-utilities/components/global/SVGS/AllSvgs';
import React from 'react';
import IconSearch from '../icon/icon-search';
import IconXCircle from '../icon/icon-x-circle';
import AnimateHeight from 'react-animate-height';

export default function ViewModeSidebar() {
    const isSidebarOpen = useSelector((state) => state.themeConfig.viewSidebar);
    const dispatch = useDispatch();



    const [active, setActive] = useState('1');
    const togglePara = (value) => {
        setActive((oldValue) => {
            return oldValue === value ? '' : value;
        });
    };



    return (
        <PerfectScrollbar className="relative h-full grow ltr:-mr-3.5 ltr:pr-3.5 rtl:-ml-3.5 rtl:pl-3.5">
            <div className="overflow-y-auto">
                <div className="min-h-[600px]">
                    <button className=" p-1 " onClick={() => dispatch(ViewinvoiceSidebar())}>
                        <div>{openbuttonsidebar}</div>
                    </button>

                    <Tab.Group>
                        {/* Tab List */}

                        <Tab.List className="mt-3 flex flex-wrap border-b">
                            <Tab disabled as={Fragment}>
                                {({ selected }) => (
                                    <button
                                        className={`${
                                            selected ? ' text-primary !outline-none before:!w-full' : ''
                                        } relative -mb-[1px]  flex cursor-not-allowed items-center py-3 pr-2 before:absolute before:bottom-0 before:left-0 before:right-0 before:m-auto before:inline-block before:h-[1px] before:w-0 before:bg-primary before:transition-all before:duration-700 hover:text-primary hover:before:w-full`}
                                    >
                                        Overview
                                    </button>
                                )}
                            </Tab>
                            <Tab as={Fragment}>
                                {({ selected }) => (
                                    <button
                                        className={`${
                                            selected ? 'font-bold text-primary !outline-none before:!w-full' : ''
                                        } relative -mb-[1px] flex items-center p-2 py-3 before:absolute before:bottom-0 before:left-0 before:right-0 before:m-auto before:inline-block before:h-[1px] before:w-0 before:bg-primary before:transition-all before:duration-700 hover:text-primary hover:before:w-full`}
                                    >
                                        Activities
                                    </button>
                                )}
                            </Tab>
                            <Tab disabled as={Fragment}>
                                {({ selected }) => (
                                    <button
                                        className={`${
                                            selected ? ' text-primary !outline-none before:!w-full' : ''
                                        } relative -mb-[1px] flex cursor-not-allowed items-center p-2 py-3 before:absolute before:bottom-0 before:left-0 before:right-0 before:m-auto before:inline-block before:h-[1px] before:w-0 before:bg-secondary before:transition-all before:duration-700 hover:text-secondary hover:before:w-full`}
                                    >
                                        Associations
                                    </button>
                                )}
                            </Tab>
                        </Tab.List>

                        {/* Tab Panels */}
                        <Tab.Panels>
                            <Tab.Panel>
                                <div className="active pt-5">message</div>
                            </Tab.Panel>

                            <Tab.Panel>
                                <div className="mt-4 flex justify-between">
                                    <div className="relative w-full max-w-[230px]">
                                        <input
                                            type="text"
                                            className="peer form-input bg-gray-100 placeholder:tracking-widest sm:bg-transparent ltr:pl-9 ltr:pr-9 ltr:sm:pr-4 rtl:pl-9 rtl:pr-9 rtl:sm:pl-4"
                                            placeholder="Search..."
                                        />
                                        <button type="button" className="absolute inset-0 h-9 w-9 appearance-none peer-focus:text-primary ltr:right-auto rtl:left-auto">
                                            <IconSearch className="mx-auto" />
                                        </button>
                                        <button type="button" className="absolute top-1/2 block -translate-y-1/2 hover:opacity-80 sm:hidden ltr:right-2 rtl:left-2" onClick={() => setSearch(false)}>
                                            <IconXCircle />
                                        </button>
                                    </div>

                                    <div className="btn btn-primary w-fit gap-1">
                                        <h2>Collapse all</h2>
                                        {whitesv}
                                    </div>
                                </div>

                                <div className="mt-6 flex gap-4 rounded-[6px] bg-[#F1F2F3] p-2 px-2 text-[12px] text-[#888EA8]">
                                    <h2 className="font-bold text-primary">Activity</h2>
                                    <h2>Notes</h2>
                                    <h2>Emails</h2>
                                    <h2>Calls</h2>
                                    <h2>Tasks</h2>
                                    <h2>Meetings</h2>
                                </div>

                                <div className="mt-4 flex gap-4 px-2">
                                    <h2 className="text-[12px] text-[#837E86]">Filter by:</h2>

                                    <div className="flex  items-center">
                                        <h2 className="font-bold text-primary ">Filter activity (21/29)</h2>
                                        {samalsvg}
                                    </div>

                                    <div className="flex  items-center">
                                        <h2 className="font-bold text-primary ">All users</h2>
                                        {samalsvg}
                                    </div>
                                </div>

                                <div className="mt-12 flex items-center gap-1 ">
                                    <div className="h-[1px] w-full bg-[#E0E6ED]" />
                                    <p className="flex flex-nowrap items-center gap-1">
                                        {smald} <h2 className="whitespace-nowrap">Upcoming Activities</h2>
                                    </p>
                                    <div className="h-[1px] w-full bg-[#E0E6ED]" />
                                </div>











                                <div className="mb-5 mt-3">
    <div className="space-y-2 font-semibold">
        <div className="border border-[#d3d3d3] rounded dark:border-[#1b2e4b]">
            <button
                type="button"
                className={`p-4 w-full text-white-dark dark:bg-[#1b2e4b] `}
                onClick={() => togglePara('1')}
            >
  <div className='flex '>
  <div className='flex gap-1'>
          <h2 className='text-[12px] text-primary'>Task assigned to Mehmood Rajoka</h2>
           <div>{caland}</div>
           <h2 className='text-[12px] text-primary'>Due: 6 Jan 2025 at 10:00 GMT</h2>
          </div>
          <div className={`ltr:ml-auto rtl:mr-auto ${active === '1' ? 'rotate-90' : ''}`}>
                 {accord}
                </div>


  </div>
          <div className=' w-fit'>
        <label className="flex justify-start px-2 mt-2">
            <input type="checkbox" className="form-checkbox rounded-full outline-primary" defaultChecked />
            <span>Follow up with Mehmood Rajoka</span>
        </label>
    </div>
             
            </button>
            <div>
                <AnimateHeight duration={300} height={active === '1' ? 'auto' : 0}>
                    <div className="space-y-2 p-4 text-white-dark text-[13px]  border-[#d3d3d3] dark:border-[#1b2e4b]">
                      <div className='border-t'/>
<h2>Due date</h2>

<div className='flex gap-2 items-center'>

<div className='flex gap-2'>In 3 business days (Monday){derr}</div>
<div className='flex rounded-[6px] gap-2 bg-gray-100 p-1 w-fit text-black'>{clock}10:00</div>

</div>




                    </div>
                </AnimateHeight>
            </div>
        </div>


        </div>

        </div>












                                <div className="mt-7 flex items-center gap-1">
                                    <div className="h-[1px] w-full bg-[#E0E6ED]" />
                                    <p className="whitespace-nowrap"> Activity History</p>
                                    <div className="h-[1px] w-full bg-[#E0E6ED]" />
                                </div>

                                <div className="mt-4 flex items-center justify-between">
                                    <div className="flex gap-4">
                                        {girlprof}
                                        <div>
                                            <h2 className="text-[14px] font-semibold">Jawad</h2>
                                            <h2 className="text-[14px] font-semibold text-[#837E86]">Test note</h2>

                                            <h2 className="mt-1 text-[12px] text-[#837E86]">2days ago</h2>
                                        </div>
                                    </div>
                                    <div className="text-[12px] text-[#837E86]">28 Dec 2024 at 19:37</div>
                                </div>

                                <div className="mt-4 border-t" />

                                <div className="mt-4 flex items-center justify-between">
                                    <div className="flex gap-4">
                                        {girlprof}
                                        <div>
                                            <h2 className="text-[14px] font-semibold">Sameer</h2>
                                            <h2 className="text-[14px] font-semibold text-[#837E86]">Test note</h2>

                                            <h2 className="mt-1 text-[12px] text-[#837E86]">2days ago</h2>
                                        </div>
                                    </div>
                                    <div className="text-[12px] text-[#837E86]">28 Dec 2024 at 19:37</div>
                                </div>

                                <div className="mt-4 border-t" />

                                <div className="mt-4 flex items-center justify-between">
                                    <div className="flex gap-4">
                                        {girlprof}
                                        <div>
                                            <h2 className="text-[14px] font-semibold">Jawad</h2>
                                            <div className="flex items-center gap-2 text-[14px] font-semibold text-[#837E86]">
                                                {graydot}
                                                <span>No</span>
                                                <span>{blackar}</span>
                                                <span className="text-[#2D2D63]">Yes</span>
                                                <span>(Is Move Sent)</span>
                                            </div>

                                            <h2 className="mt-1 text-[12px] text-[#837E86]">2days ago</h2>
                                        </div>
                                    </div>
                                    <div className="text-[12px] text-[#837E86]">28 Dec 2024 at 19:37</div>
                                </div>

                                <div className="mt-4 border-t" />

                                <div className="mt-4 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        {girlprof}
                                        <h2 className="text-[14px] font-semibold">Hamza</h2>

                                        {smmesage}
                                    </div>

                                    <div className="text-[12px] text-[#837E86]">28 Dec 2024 at 19:37</div>
                                </div>

                                <div className="mx-auto ml-12  max-w-[370px] p-2 text-[#837E86] shadow-lg">
                                    Subject: Bryxo Limited Invoice (Ref INV/2024/00002)
                                    <p className="mt-1">Dear Mehmood Rajoka,</p>
                                    <p className="mt-3">Here is your invoice INV/2024/00002 amounting in £10.00 from Bryxo Limited. Please remit payment at your earliest convenience.</p>
                                    <p className="mt-3">Please use the following communication for your payment: INV/2024/00002.</p>
                                    <p className="mt-3">Do not hesitate to contact us if you have any questions.</p>
                                </div>

                                <div className=" mx-auto mt-2 max-w-[350px] p-2">
                                    <div className="flex w-fit gap-2 rounded-[6px] bg-primary p-2 ">
                                        {pdf}
                                        <div className="text-[10px] text-white">
                                            <h2>INV_2024_00002.pdf </h2>
                                            <h2>PDF</h2>
                                        </div>

                                        <div>
                                            {delsm}
                                            <div className="mt-2">{smaroww}</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-4 border-t" />

                                <div className="mt-4 flex items-center justify-between">
                                    <div className="flex gap-4">
                                        {girlprof}
                                        <div>
                                            <h2 className="text-[14px] font-semibold">Zain</h2>
                                            <h2 className="text-[14px] font-semibold text-[#837E86]">Invoice validated</h2>

                                            <div className="flex items-center gap-2 text-[14px] font-semibold text-[#837E86]">
                                                {graydot} / <span>{blackar}</span> <span className="text-[#2D2D63]">INV/2024/00002</span> <span>(Number)</span>
                                            </div>

                                            <div className="mt-2 flex items-center gap-2 text-[14px] font-semibold text-[#837E86]">
                                                {graydot}None<span>{blackar}</span> <span className="text-[#2D2D63]">INV/2024/00002</span> <span> ( Reference)</span>
                                            </div>

                                            <div className="mt-2 flex items-center gap-2 text-[14px] font-semibold text-[#837E86]">
                                                {graydot}Draft <span>{blackar}</span> <span className="text-[#2D2D63]">INV/2024/00002</span> <span> (Payment )</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-[12px] text-[#837E86]">2days ago</div>
                                </div>

                                <div className="mt-4 border-t" />

                                <div className="mt-4 flex items-center justify-between">
                                    <div className="flex gap-4">
                                        {girlprof}
                                        <div>
                                            <h2 className="text-[14px] font-semibold">Husnain</h2>

                                            <div className="flex items-center gap-2 text-[14px] font-semibold text-[#837E86]">
                                                {graydot} £ 0.00£ <span>{blackar}</span> <span className="text-[#2D2D63]">£10.00</span> <span> (Untaxed Amount)</span>
                                            </div>

                                            <div className="flex items-center gap-2 text-[14px] font-semibold text-[#837E86]">
                                                {graydot} None <span>{blackar}</span> <span className="text-[#2D2D63]">Mehmood Rajoka</span> <span> (Partner)</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-[12px] text-[#837E86]">2days ago</div>
                                </div>

                                <div className="mt-4 border-t" />

                                <div className="mt-4 flex items-center justify-between">
                                    <div className="flex gap-4">
                                        {girlprof}
                                        <div>
                                            <h2 className="text-[14px] font-semibold">Jawad</h2>
                                            <h2 className="text-[14px] font-semibold text-[#837E86]">Invoice Created</h2>
                                        </div>
                                    </div>
                                </div>
                            </Tab.Panel>

                            <Tab.Panel>Action</Tab.Panel>
                        </Tab.Panels>
                    </Tab.Group>
                </div>
            </div>
        </PerfectScrollbar>
    );
}
