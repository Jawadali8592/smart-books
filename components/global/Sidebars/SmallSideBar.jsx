import React from 'react'
import { SideBarAccountants, SideBarAccountantsWhite, SideBarBank, SideBarBankWhite, SideBarCRM, SideBarCRMWhite, SideBarChatNow, SideBarChatNowWhite, SideBarFeedback, SideBarFeedbackWhite, SideBarHeart, SideBarHeartWhite, SideBarHome, SideBarHomeWhite, SideBarIntegration, SideBarIntegrationWhite, SideBarInventory, SideBarInventoryWhite, SideBarLibrary, SideBarLibraryWhite, SideBarPeople, SideBarPeopleWhite, SideBarPlus, SideBarPlusWhite, SideBarPurchases, SideBarPurchasesWhite, SideBarReports, SideBarReportsWhite, SideBarSales, SideBarSalesWhite, SideBarTodo, SideBarTodoWhite, SideBarsettings, SideBarsettingsWhite, SmallSideBarBtn } from '../../../books-utilities/components/global/SVGS/AllSvgs'
import Link from 'next/link'
import Image from 'next/image'
import { createCompanyDetail } from '@/books-utilities/JSON'

export default function SmallSideBar({ IsSmallBar, setIsSmallBar }) {
    const CustumLink = ({ href, icon, iconWhite, title }) => {
        return (
            <div className='group relative'>
                <Link href={href} className='rounded-[8px] p-[5px] flex justify-between items-center group-hover:bg-blue'>
                    <span className='group-hover:block hidden'>{iconWhite}</span>
                    <span className='group-hover:hidden block'>{icon}</span>
                </Link>
                <div className='group-hover:block hidden bg-pink absolute whitespace-nowrap top-0 left-10 px-[10px] py-[5px] text-[#252525] font-[400] text-[12px] rounded-[5px] shadow-startbox'>
                    <span>{title}</span>
                </div>
            </div>
        )
    }
    const SmallSideBarLinks = [
        { href: "#", icon: SideBarHome, iconWhite: SideBarHomeWhite, title: "Home" },
        { href: "#", icon: SideBarTodo, iconWhite: SideBarTodoWhite, title: "Todo" },
        { href: "#", icon: SideBarLibrary, iconWhite: SideBarLibraryWhite, title: "Library" },
        { href: "#", icon: SideBarReports, iconWhite: SideBarReportsWhite, title: "Reports" },
        { href: "#", icon: SideBarBank, iconWhite: SideBarBankWhite, title: "Bank" },
        { href: "#", icon: SideBarSales, iconWhite: SideBarSalesWhite, title: "Sales" },
        { href: "#", icon: SideBarPurchases, iconWhite: SideBarPurchasesWhite, title: "Purchases" },
        { href: "#", icon: SideBarInventory, iconWhite: SideBarInventoryWhite, title: "Inventory" },
        { href: "#", icon: SideBarPeople, iconWhite: SideBarPeopleWhite, title: "People" },
        { href: "#", icon: SideBarCRM, iconWhite: SideBarCRMWhite, title: "CRM" },
        { href: "#", icon: SideBarAccountants, iconWhite: SideBarAccountantsWhite, title: "Accountants" },
        { href: "#", icon: SideBarIntegration, iconWhite: SideBarIntegrationWhite, title: "Integration" },
        { href: "#", icon: SideBarsettings, iconWhite: SideBarsettingsWhite, title: "Settings" },
        { href: "#", icon: SideBarFeedback, iconWhite: SideBarFeedbackWhite, title: "Feedback" },
        { href: "#", icon: SideBarHeart, iconWhite: SideBarHeartWhite, title: "Heart" },
        { href: "#", icon: SideBarChatNow, iconWhite: SideBarChatNowWhite, title: "Chat Now" },
    ];
    return (
        <div className='relative flex-col flex justify-center items-center gap-[12px]'>
            <span onClick={() => setIsSmallBar(!IsSmallBar)} className={`md:block hidden ${IsSmallBar && "rotate-180"} absolute top-[50px] -right-6 cursor-pointer`}>
                {SmallSideBarBtn}
            </span>
            <div className='z-[99999999] relative group'>
                <button
                    className='p-[5px] rounded-[8px] group-hover:bg-blue flex justify-between items-center'
                    type='button'>
                    <span className='flex items-center gap-[12px]'>
                        <span className='group-hover:hidden block'>{SideBarPlus}</span>
                        <span className='group-hover:block hidden'>{SideBarPlusWhite}</span>
                    </span>
                </button>
                <div className='z-[99999] w-[175px] flex flex-col group-hover:pt-[14px] group-hover:pb-[10px] absolute top-0 left-[30px] rounded-[5px] ease-in-out shadow-company bg-white duration-200 overflow-hidden h-[0px] group-hover:h-auto  transition-all'>
                    {createCompanyDetail.map((data, index) => (
                        <div key={index} className='pb-[6px] border-b border-[rgba(37,37,37,0.15)] flex flex-col'>
                            <span className='mt-[4px] text-[#837E86] px-[10px] text-[12px] font-[400]'>{data?.title}</span>
                            <span className='p-[10px] mt-[6px] text-[#252525] text-[12px] font-[400] cursor-pointer hover:bg-pink'>
                                {data?.data}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
            {SmallSideBarLinks.map((link, index) => (
                <div key={index}>
                    <CustumLink
                        href={link?.href}
                        icon={link?.icon}
                        iconWhite={link?.iconWhite}
                        title={link?.title}
                    />
                </div>
            ))}
            <button className='group mb-[17px] flex bg-blue rounded-[7px] justify-between items-center p-[5px]'>
                <Image
                    src={"https://res.cloudinary.com/dkwkl2k35/image/upload/v1719390532/Upload_zrjf6c.png"}
                    className='w-[25px] h-[25px]'
                    width={25}
                    height={25}
                    alt='Upgrade white icon'
                />
            </button>
        </div>
    )
}
