'use client';

import React, { useState } from 'react';
import { addplus, bordersvg, bt, del, filter } from './SVG';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import { useForm, useFieldArray } from 'react-hook-form';
import { useSelector } from 'react-redux';

import FILTER from './FILTER';

import Dropdown from '@/components/dropdown';

import NAME from './NAME';
import ACCOUNT from './ACCOUNT';
import PROFITLOSSHEADER from './PROFITLOSSHEADER';
import BUSSINESSOVERVIEW from './BUSSINESSOVERVIEW';
import BASICACCURALSECTION from './BASICACCURALSECTION';
import PDFWrapper from '@/books-utilities/components/global/print-pdf/PDFWrapper';

export default function PROFITANDLOSS({report, searchParams = ''}) {
    const {
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        console.log('Submitted Form Data:', data);
    };

    return (
        <div className=" ">
            {/* <SIDEBAR2/> */}
            {/* <form onSubmit={handleSubmit(onSubmit)} className="space-y-1"> */}
                <PROFITLOSSHEADER />

                <div className=" w-full   bg-white shadow-signshadow dark:bg-black">
                    <div className="p-6">
                        <BUSSINESSOVERVIEW text="Profit and Loss" />

                     <div className='mt-4 w-full'>

                        <BASICACCURALSECTION />
                     </div>

                        {/* <FILTER /> */}
                        <PDFWrapper pdfName="MyComponent.pdf">
                        <NAME pagehead="Profit and Loss" />

                        <div className="w-full overflow-x-auto">
                            <div className="min-w-[1000px]">
                                <ACCOUNT  report={report} searchParams={searchParams}/>
                            </div>
                        </div>
                        </PDFWrapper>
                    </div>
                </div>
            {/* </form> */}
        </div>
    );
}
