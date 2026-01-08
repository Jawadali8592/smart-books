
import Context from '@/books-utilities/utils/context';
import { add_new_customer_key, add_new_product_modal_key, add_new_supplier_key, contact_type_customer_key, contact_type_supplier_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { QueryClient, useQuery } from '@tanstack/react-query';
import React, { Suspense, useContext } from 'react';
import { cross_red_svg } from '../SVGS/AllSvgs';
import Create_product from '@/books-utilities/components/products/create_products/Create_product';

import dynamic from 'next/dynamic';
import { Loader } from '@mantine/core';


const CreateContactDrawer = dynamic(() => import('@/books-utilities/components/contacts/Create/CreateContactDrawer'), {
    ssr: false,
});

const Parent_modal = ({ res }) => {
    const { message, setMessage } = useContext(Context);

    //   const queryClient = new QueryClient();

    return (
        <>
            <div className="x fixed left-0 top-0 z-50 h-auto w-full overflow-auto bg-[#80808087]">
                {/* to create customer  */}


                {res?.key == add_new_customer_key ? (
                    <>
                        <div className="h-screen">
                            <div className="float-right h-full w-[90%] overflow-y-auto bg-white dark:bg-black md:w-[600px]">
                                <div className="flex w-full items-center justify-between border-b p-3">
                                    {' '}
                                    <h1 className=" border-slate-300 p-2 px-3 text-[18px] font-semibold dark:text-white">Create customer</h1>
                                    <button
                                        onClick={() => {
                                            setMessage(null);
                                        }}
                                    >
                                        {cross_red_svg}
                                    </button>
                                </div>

                                <Suspense
                                    fallback={
                                        <div className="flex justify-center">
                                            <Loader />
                                        </div>
                                    }
                                >
                                
                                    <CreateContactDrawer modal={true} contact_type={contact_type_customer_key} />
                                </Suspense>
                            </div>
                        </div>
                    </>
                ) : (
                    <></>
                )}

                {/* to create supplier  */}


                {res?.key == add_new_supplier_key ? (
                    <>

                    
                          <div className="h-screen">
                          <div className="float-right h-full  overflow-y-auto bg-white dark:bg-black max-w-[600px]">
                                <div className="flex w-full items-center justify-between p-5">
                                    {' '}
                                    <h1 className="rounded-md border border-slate-300 dark:text-dark-light p-2 px-3">New Supplier</h1>
                                    <button
                                        onClick={() => {
                                            setMessage(null);
                                        }}
                                    >
                                        {cross_red_svg}
                                    </button>
                                </div>
                                {/* its a create contact component not only for create customer but also for suplier and others*/}
                                <CreateContactDrawer modal={true} contact_type={contact_type_supplier_key} />
                            </div>
                        </div>
                    </>
                ) : (
                    <></>
                )}

                {/* to create product */}

                {res?.key == add_new_product_modal_key ? (
                    <>
                    <div className="h-screen">
                    <div className="float-right h-full w-[90%] overflow-y-auto bg-white dark:bg-black max-w-[600px]">
                                <div className="sticky top-0 z-10 flex w-full items-center justify-between bg-white px-5 py-3 mt-2 dark:bg-black">
                                    {' '}
                                    <h1 className="text-[18px] font-[700] dark:text-dark-light">New Item</h1>
                                    <button
                                        onClick={() => {
                                            setMessage(null);
                                        }}
                                    >
                                        {cross_red_svg}
                                    </button>
                                </div>

                                <Create_product modal={true}  itemForEdit={undefined} />
                            </div>
                        </div>
                    </>
                ) : (
                    <></>
                )}
            </div>
        </>
    );
};

export default Parent_modal;
