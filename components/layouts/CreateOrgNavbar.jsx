'use client';
import { crossess, orgSvgg } from '@/books-utilities/components/add-company/SvgsAddcompany';
import Appsmenu from '@/headerlayoututils/Appsmenu';
import React from 'react';
import UserProfileDropdown_sm from './header/user_profile/UserProfileDropdown_sm';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';

const CreateOrgNavbar = () => {
    return (
        <>
            <>
                <div className="flex items-center gap-2">
                    <DynamicLinkCover link={'/'}>
                        <div className="border-r border-r-gray-400 pr-2">{crossess}</div>
                    </DynamicLinkCover>

                    <h2 className="pl-1 text-[18px] font-semibold dark:text-dark-light">Create Organisation</h2>
                </div>

                <div className="flex items-center gap-4  ">
                    {orgSvgg}

                    <Appsmenu />

                    <div>
                        <UserProfileDropdown_sm />
                    </div>
                </div>
            </>
        </>
    );
};

export default CreateOrgNavbar;
