import { noJournals } from '@/books-utilities/components/global/SVGS/AllSvgs';
import React from 'react';

export default function NoJournal() {
    return (
        <div className='bg-white shadow-md h-[500px] rounded-[6px] mt-2'>
<div className='mt-10 h-full'>

        <div className=" flex h-full justify-center flex-col items-center">
            <div className="mx-auto w-fit">{noJournals}</div>

            <h2 className="mt-12 text-center text-[18px] md:text-[20px] ">Start making journal entries.</h2>
            <h3 className="mt-4 text-center text-[14px] text-[#667085]">You can transfer & adjust money between accounts.</h3>

            <h2 className="mt-8 text-center text-primary">Import Journals</h2>
        </div>
</div>
        </div>
    );
}
