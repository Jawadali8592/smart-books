import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import Banking_header from '@/books-utilities/components/smart-hub/banking/header/Banking_header';
import ListAllAccountsMain from '@/books-utilities/components/smart-hub/banking/list_accounts/ListAllAccountsMain';
import React from 'react';

export const metadata = {
    title: 'Bank Accounts | Smart Hub | SmartBooks',
};
const page = () => {
    return (
        <div className='mt-6'>
            <div className="mx-auto w-[97%]">
                <Banking_header />
                 <ListAllAccountsMain/>
            </div>
        </div>
    );
};

export default page;
