'use client';
import React, { useState } from 'react';
import { rq_get_products } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { useQuery } from '@tanstack/react-query';
import { get_products_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Loader from '@/books-utilities/components/global/Loder/Loader';
import { ten_s, twenty_s } from '@/books-utilities/utils/all_stale_time/Stale_times';
import invoice_items_selected_index_hook from '@/books-utilities/context/invoice_items_selected_index';
import invoice_items_hook from '@/books-utilities/context/invoice_items_states';
import exchange_rate_hook from '@/books-utilities/context/exchange_rate';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';

const Fetched_Products = () => {
    // const { selected_customer, set_selected_customer } =
    // selected_customer_hook();
    const [searchTerm, setSearchTerm] = useState('');
    const { products, setProducts } = invoice_items_hook();
    const { index, setIndex } = invoice_items_selected_index_hook();
    const { current_exchange_rate, set_current_exchange_rate } = exchange_rate_hook();
    // console.log(products);
    // console.log(index)

    function call() {
        return get_api_template(`${process.env.BACKEND_URL}${get_products_api_path}`, {
            for_dropdown: true,
        });
    }

    const { isPending, error, data } = useQuery({
        queryKey: [rq_get_products],
        queryFn: call,
        staleTime: 10000,
        cacheTime: 0, // Ensures the data is cleared when component unmounts
        refetchOnMount: true, // Refetches when the component mounts
        retry: 2,
    });

    function set_item_fn(item) {
        let { id, sale_price, sales_tax, name, sales_account } = item;
        const updatedProducts = [...products];
        updatedProducts[index] = {
            ...updatedProducts[index], // Copy existing fields
            product_id: id, // Update specific fields
            price: sale_price,
            sales_tax: sales_tax,
            title: name,
            account_id: sales_account,
        };
        setProducts(updatedProducts);
    }
    // console.log(products)
    // console.log(error);

    // let customers = data?.payload?.customers ?? [];

    // function addstate(option) {
    //   if (option) {
    //     // setState1(option);
    //     set_selected_customer(option);
    //     setIsOpen(false);
    //   }
    // }
    // console.log(customers)

    const isProductSelected = (productValue) => {
        return products.some((product) => product.product_id === productValue.id);
    };

    if (error) {
        return <p className="text-center font-helvatica text-[13px] text-light_grey">{error?.message}</p>;
    }

    const FilteredItems = data?.payload?.items.filter((item) => item.name.toLowerCase().includes(searchTerm.toLowerCase()));

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };
    // console.log(data?.payload)
    return (
        <>
            <div className="mb-2">
                <input
                    // ref={searchref}
                    type="search"
                    className="form-input w-full"
                    placeholder="Select or add products or service"
                    value={searchTerm}
                   
                    onChange={handleSearchChange}
                />
            </div>
            {/* {error ? <></> : <></>} */}
            {isPending ? (
                <div className="flex items-center justify-center px-4 py-5">
                    <WheelLoaderIcon />
                </div>
            ) : (
                <div className="flex max-h-60 flex-col overflow-y-scroll p-1 px-2">
                    {FilteredItems?.map((value, mapIndex) => {
                        // Check if this product is in the products array
                        const isSelected = isProductSelected(value);

                        return (
                            <div
                                onClick={() => {
                                    set_item_fn(value);
                                }}
                                key={mapIndex}
                                className={`group mb-3 w-full cursor-pointer rounded-[6px] p-1 px-3 transition-all duration-200 hover:bg-primary hover:text-white ${
                                    isSelected
                                        ? 'bg-primary  text-white shadow-md' // Selected background
                                        : '' // Default background
                                }`}
                            >
                                {/* name */}
                                <h3 className="text-md mb-2 font-medium ">{value?.name}</h3>

                                {/* price */}
                                <div className={`flex items-center gap-1 text-[12px]  ${isSelected ? 'text-white' : 'text-[#888EA8] group-hover:text-white'} `}>
                                    <span>Price :</span>
                                    <span>{`${value.organization?.base_currency}  ${value?.sale_price}`}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </>
    );
};

export default Fetched_Products;
