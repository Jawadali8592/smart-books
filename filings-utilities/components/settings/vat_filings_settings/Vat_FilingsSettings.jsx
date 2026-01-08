'use client';
import React, { useState } from 'react';
import Connect_with_hmrc from './Connect_with_hmrc';
import ConnectOnYourOwn from './ConnectOnYourOwn';
import { useQuery } from '@tanstack/react-query';
import { rq_get_tax_filing_settings_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { tax_filings_settings_api_base_path } from '@/books-utilities/utils/paths/Backend_paths';
import { Loader } from '@mantine/core';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';

const Vat_FilingsSettings = () => {
    // Sample components for conditional rendering

    const { isPending, isError, data } = useQuery({
        queryKey: [rq_get_tax_filing_settings_key], // Use your query key
        queryFn: async () => {
            const data = get_api_template(`${process.env.BACKEND_URL}${tax_filings_settings_api_base_path}`);
            return data;
        },
        staleTime: 5 * 1000, // 10 seconds, adjust as needed
        cacheTime: 5 * 1000,
        retry: 2,
    });

    // State to track which radio button is selected
    const [selectedOption, setSelectedOption] = useState('option1');

    // Handler for radio button change
    const handleRadioChange = (event) => {
        setSelectedOption(event.target.id);
    };

    if (isPending) {
        return (
            <div className="my-10 flex items-center justify-center">
                {' '}
                <Loader />{' '}
            </div>
        );
    }
    // if (isError) {
    //     return <Resource_not_found />;
    // }
    
    // console.log(data)
    return (
        <>
            <div>
                <div className=" flex w-full flex-wrap items-center rounded-md bg-[#E0E6ED]/30 dark:bg-black p-4">
                    <h2 className="text-[12px] font-semibold md:text-[14px]">VAT Return Filing</h2>

                    <div className="mx-5 flex w-full flex-wrap md:w-[80%]">
                        <div className="p-2">
                            <label className="inline-flex cursor-pointer">
                                <input
                                    type="radio"
                                    id="option1"
                                    name="how"
                                className="form-radio peer"
                                    checked={selectedOption === 'option1'}
                                    defaultChecked={true}
                                    onChange={handleRadioChange}
                                />


                                <span className="peer-checked:text-primary">I want to file my VAT returns to HMRC through Bryxo Books</span>
                            </label>
                        </div>
                        <div className="p-2">
                            <label className="inline-flex cursor-pointer">
                                <input type="radio" id="option2" name="how"  className="peer form-radio" checked={selectedOption === 'option2'} onChange={handleRadioChange} />
                                <span className=" peer-checked:text-primary">I'll file my VAT returns on my own.</span>
                            </label>
                        </div>
                    </div>
                </div>
                {/* Conditionally render the components based on the selected radio button */}
                <div className="mt-5 pl-2 bg-white shadow-sm dark:bg-black">
                    {selectedOption === 'option1' && <Connect_with_hmrc defaultSettings={data?.payload}/>}
                    {selectedOption === 'option2' && <ConnectOnYourOwn defaultSettings={data?.payload} />}
                </div>
            </div>
        </>
    );
};

export default Vat_FilingsSettings;
