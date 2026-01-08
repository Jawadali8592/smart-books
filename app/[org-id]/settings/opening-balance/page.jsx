import Listings_page_header from '@/books-utilities/components/global/main_header/Listings_page_header';
import CheckList from '@/books-utilities/components/opening-balances/CheckList';
import DataEntryComponent from '@/books-utilities/components/opening-balances/DataEntryComponent';
import GlobalHearder from '@/books-utilities/components/opening-balances/GlobalHearder';
import OpeningBalanceSvg from '@/books-utilities/components/opening-balances/svg/OpeningBalanceSvg';
import TotalComponent from '@/books-utilities/components/opening-balances/TotalComponent';
import IconX from '@/components/icon/icon-x';
import Link from 'next/link';
import React from 'react';

export default async function page() {
 

    return (
        <div className="p-2 md:p-4">
            <div className="flex items-center justify-between gap-4 p-2">
                <div>
                    <Link href="#" className="text-primary hover:underline">
                        Settings .{' '}
                    </Link>
                    <span> Opening Balance</span>
                </div>

                <button type="button" className="text-danger">
                    <IconX className="h-[18px] w-[18px] flex-shrink-0" />
                </button>
            </div>
            <div className="mt-5">
                {/* <GlobalHearder text={'Opening Balances'} /> */}
                <Listings_page_header
                    heading={'Opening Balances'}
                    svg={<OpeningBalanceSvg />}
                    buttons={
                        <div className="flex items-center gap-2">
                            <button className="btn shadow-none">Import Opening Balance</button>
                            {/* <button className="btn btn-primary">Import Opening Balance</button> */}
                        </div>
                    }
                />
            </div>
            <div className="mt-5">
                <CheckList />
            </div>
            <div className="mt-5">
                <DataEntryComponent />
            </div>
            <div className="mt-5">
                <TotalComponent />
            </div>
        </div>
    );
}
