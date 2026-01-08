import { add_expenses_path } from '@/books-utilities/links/ALL_links';
import React from 'react';
import Global_add_new_button from '../main_header/Global_add_new_button';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { nocollectpayment, noUserSvg } from '../SVGS/AllSvgs';

const NoExpenses_screen = () => {
    const { main_url } = main_url_hook();

    return (
        <div className=" flex h-[60vh] justify-center flex-col items-center">
            <div className="mx-auto w-fit">{noUserSvg}</div>

            <h2 className="mt-12 text-center text-[18px] md:text-[20px] ">Owe money? It's good to pay Expense on time!</h2>
            <h3 className="mb-5 mt-4 text-center text-[14px] text-[#667085]">
                If you've purchased something for your business, and you don't have to repay it immediately, then you can record it as a expense.
            </h3>
            <Global_add_new_button text={'Create a expense'} link={main_url + add_expenses_path} />
        </div>
    );
};

export default NoExpenses_screen;
