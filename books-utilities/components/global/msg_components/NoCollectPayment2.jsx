import React from 'react';
import { nocollectpayment, plussvg } from '../SVGS/AllSvgs';
import main_url_hook from '@/books-utilities/context/main_url_states';
import Global_add_new_button from '../main_header/Global_add_new_button';
import { add_new_record_payments_path } from '@/books-utilities/links/ALL_links';

export default function NoCollectPayment2() {
     const { main_url } = main_url_hook();
    return (
        <div className="md:mt-28 mt-6 flex h-auto flex-col items-center">
            <div className="mx-auto w-fit">{nocollectpayment}</div>

            <h2 className="mt-6 text-black font-semibold font-nunito text-center text-sm/5">Easily Track and Record Payments</h2>
            <h3 className="mt-3.5 mb-6 font-normal text-center text-sm/5 text-[#667085]">
                Record customer payments quickly and easily to keep your accounts up to date and streamline
                <br />
                your financial tracking.
            </h3>
        
            <Global_add_new_button text={'Collect Payment'} link={main_url + add_new_record_payments_path} />
            <h2 className="mt-3.5 font-normal text-center text-xs/[18px] text-primary">Learn more about payments</h2>
        </div>
    );
}
