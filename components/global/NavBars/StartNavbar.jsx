import Image from 'next/image';
import React from 'react';
import { AddCompanyNavbarDownArrow, navbarKing } from '../../../books-utilities/components/global/SVGS/AllSvgs';
import Link from 'next/link';
import Notifications from './UserAnotherdetail';
import UserProfileDropDown from './UserProfileDropDown';

export default function StartNavbar() {
    return (
        <div className="bg-white">
            <div className=" max-width flex items-center justify-between px-[40px] md:px-[100px]">
                <Link href={'/'}>
                    <Image src={'/books/images/smartbooks.svg'} alt="image" width={150} height={50} className="h-[50px] w-[150px]" priority={true} />
                </Link>
                <div className="flex items-center justify-center gap-[15px]">
                    <Notifications left={'-left-[170px] lg:-left-[300px]'} />
                    <UserProfileDropDown top={'top-[50px]'} />
                </div>
            </div>
        </div>
    );
}
