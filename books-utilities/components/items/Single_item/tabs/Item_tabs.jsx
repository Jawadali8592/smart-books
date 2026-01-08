'use client';
import React from 'react';
import { Tab } from '@headlessui/react';
import { Fragment } from 'react';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';

const Item_tabs = ({ item }) => {
    return (
        <div className='bg-white dark:bg-black dark:text-dark-light shadow-sm h-[90vh] rounded-[6px]'>
            <Tab.Group>
                <Tab.List className="mt-3 flex flex-wrap border-b border-slate-200">
                    <Tab as={Fragment}>
                        {({ selected }) => (
                            <button
                                 className={`${selected ? 'text-primary !outline-none before:!w-full' : ''} relative -mb-[1px] flex items-center p-5 py-3 before:absolute before:bottom-0 before:left-0 before:right-0 before:m-auto before:inline-block before:h-[1px] before:w-0 before:bg-primary before:transition-all before:duration-700 hover:text-primary hover:before:w-full`}>
                                Overview
                            </button>
                        )}
                    </Tab>
                    <Tab as={Fragment}>
                        {({ selected }) => (
                            <button
                                 className={`${selected ? 'text-primary !outline-none before:!w-full' : ''} relative -mb-[1px] flex items-center p-5 py-3 before:absolute before:bottom-0 before:left-0 before:right-0 before:m-auto before:inline-block before:h-[1px] before:w-0 before:bg-primary before:transition-all before:duration-700 hover:text-primary hover:before:w-full`}>
                                Transactions
                            </button>
                        )}
                    </Tab>
                    {/* <Tab as={Fragment}>
                        {({ selected }) => (
                            <button
                                className={`${
                                    selected ? 'border-b !border-blue text-blue !outline-none' : ''
                                } -mb-[1px] flex items-center border-transparent p-5 py-3 before:inline-block hover:border-b hover:!border-blue hover:text-blue`}
                            >
                                Contact
                            </button>
                        )}
                    </Tab> */}
                </Tab.List>

                <Tab.Panels>
                    <Tab.Panel>
                        <div className="active p-5 ">
                           <h2 className='text-[14px] font-[600] my-5'>Product Details</h2>
                            <div className="mb-3 grid max-w-[400px] grid-cols-2 gap-2">
                                <div>
                                    <p className="p-2 font-inter text-sm ">Item type</p>
                                    <p className="p-2 font-inter text-sm  text-light_grey">{item?.type}</p>
                                </div>
                                <div className=''>
                                    <p className="p-2 font-inter text-sm  ">Unit</p>
                                    <p className="p-2 font-inter text-sm text-light_grey">{item?.unit}</p>
                                </div>
                            </div>
<div className='w-full h-px bg-gray-200 dark:bg-dark'/>
                            <h2 className="p-2 font-inter text-[14px] font-[600] mt-4 ">Sales Information</h2>

                            <div className="grid max-w-[400px] grid-cols-2 gap-2">
                                <div>
                                    <p className="p-2 font-inter text-sm ">Selling Price</p>
                                   
                                      <p className="p-2 font-inter text-sm  text-light_grey">
                                        {getCurrencySymbol(item?.organization?.base_currency)}
                                        {item?.sale_price}
                                    </p>
                                </div>
                                <div>
                                    <p className="p-2 font-inter text-sm ">Sales Account</p>
                                 
                                    <p className="p-2 font-inter text-sm  text-light_grey">{item?.salesAccount?.account_name || ''}</p>
                                </div>
                            </div>


<div className='w-full h-px bg-gray-200 mt-6 dark:bg-dark'/>


                            <div className="">
                                <h2 className="p-2 font-inter text-[14px] font-[600] mt-4 ">Purchase Information</h2>

                                <div className="grid max-w-[400px] grid-cols-2 gap-2">
                                    <div>
                                        <p className="p-2 font-inter text-sm ">Purchase Cost</p>
                                             <p className="p-2 font-inter text-sm text-light_grey">
                                            {getCurrencySymbol(item?.organization?.base_currency)}
                                            {item?.purchase_cost || ''}
                                        </p>
                                       
                                       
                                    </div>
                                    <div>
                                  
                                                <p className="p-2 font-inter text-sm ">purchase Account</p>
                                        <p className="p-2 font-inter text-sm text-light_grey">{item?.purchaseAccount?.account_name || ''}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tab.Panel>
                    <Tab.Panel>
                        <div></div>
                    </Tab.Panel>
                    <Tab.Panel>
                        <div className="pt-5"></div>
                    </Tab.Panel>
                </Tab.Panels>
            </Tab.Group>
        </div>
    );
};

export default Item_tabs;
