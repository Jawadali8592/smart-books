import getcompany_officers from '@/books-utilities/utils/actions/get_company_officers';
import React from 'react';

export default function Companyhouse_list({ data, setValue, setSelectCompany, setOfficers_name, showcompanyhouseportal, setShowcompanyhouseportal }) {
    async function companydata(obj) {
        console.log(obj)
        console.log(obj);

        let objtoset = {};

        objtoset.name = obj?.company_name || obj?.title || '';
        objtoset.reg_no = obj.company_number || '';
        objtoset.address_1 = obj?.registered_office_address?.address_line_1 || obj?.address?.address_line_1 || '';
        objtoset.city = obj?.registered_office_address?.locality || obj?.address?.locality || '';
        objtoset.post_code = obj?.registered_office_address?.postal_code || obj?.address?.postal_code || '';

        // **CHANGE 1: Added billing address fields to auto-fill from company data**
        objtoset.billing_address_1 = obj?.registered_office_address?.address_line_1 || obj?.address?.address_line_1 || '';
        objtoset.billing_address_2 = obj?.registered_office_address?.address_line_2 || obj?.address?.address_line_2 || '';

        // **CHANGE 2: Added billing city and post code fields**
        objtoset.billing_city = obj?.registered_office_address?.locality || obj?.address?.locality || '';
        objtoset.billing_post_code = obj?.registered_office_address?.postal_code || obj?.address?.postal_code || '';

        for (const key in objtoset) {
            setValue(key, objtoset[key]);
        }
        setSelectCompany('');

        let officers = await getcompany_officers(obj.company_number);
        if (officers == 404) {
            return;
        }
        if (officers?.length > 0) {
            let names = officers?.map((obj) => obj?.name);
            setOfficers_name(names);
        }
        setShowcompanyhouseportal(false);
    }

    //    console.log(objtoset);
    //

    return (
        <>
            <div className="m-2 flex max-h-[300px] flex-col overflow-y-scroll rounded-md  border-slate-300 bg-transparent p-3">
                {/* map here */}
                {data?.map((comp, index) => {
                    return (
                        <>
                            <div
                                title="click to add this company info to your customer form"
                                onClick={() => {
                                    companydata(comp);
                                }}
                                key={index}
                                className="items-left group m-2 flex w-[95%] cursor-pointer flex-col justify-start rounded-lg border bg-white p-2 px-3 outline-none hover:bg-gray-100 dark:bg-dark  md:flex-row md:justify-between"
                            >
                                <p className="font-helvatica text-[15px] font-bold text-black group-hover:text-primary dark:text-white">{comp?.company_name || comp?.title || 'No name found...'} </p>
                                <div className="flex items-center gap-4">
                                    <span className="font-helvatica text-[13px] font-light text-black group-hover:text-primary dark:text-white">{comp?.company_number}</span>
                                    <span className="font-helvatica text-[13px] font-light text-black group-hover:text-primary dark:text-white">
                                        {comp?.registered_office_address?.locality || comp?.address?.locality || ''}
                                    </span>
                                </div>
                            </div>
                        </>
                    );
                })}
            </div>
        </>
    );
}
