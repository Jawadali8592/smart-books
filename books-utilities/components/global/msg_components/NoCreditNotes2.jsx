import React from 'react';
import { nocreditnote, plussvg } from '../SVGS/AllSvgs';
import Link from 'next/link';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { add_new_creditnote_path } from '@/books-utilities/links/ALL_links';

export default function NoCreditNotes2() {
       const { main_url } = main_url_hook();
    return (
        <div className="mt-32 flex h-auto flex-col items-center">
            <div className="mx-auto w-fit">{nocreditnote}</div>

            <h2 className="mt-12 text-center text-[18px] md:text-[20px] ">Create and Track Credit Notes</h2>
            <h3 className="mt-4 text-center text-[14px] text-[#667085]">"Create credit notes to adjust invoices, handle returns, or apply discounts, keeping your accounts up to date.</h3>
            <Link href={main_url + add_new_creditnote_path} className="btn btn-primary mx-auto mt-6 w-fit cursor-pointer gap-2">
                {plussvg}

                <h2 className="text-[14px] font-semibold ">Create credit notes</h2>
            </Link>

            <h2 className="mt-8 text-center text-primary">Learn more about Credit Notes</h2>
        </div>
    );
}
