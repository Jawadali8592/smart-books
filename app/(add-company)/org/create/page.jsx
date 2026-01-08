import Image from 'next/image';
import React from 'react';
import AddCompanySteps from '@/books-utilities/components/add-company/AddCompanySteps';
import { filledTick, invoiceIcon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { NotFilledTick } from '@/books-utilities/components/global/SVGS/AllSvgs';
import AddSmartbooksDetails from '@/books-utilities/components/add-company/AddSmartbooksDetails';
import GettingReadyAccount from '@/books-utilities/components/global/msg_components/GettingReadyAccount';
import { console_create_orgs_page_path } from '@/books-utilities/links/ALL_links';
import Link from 'next/link';

import Side_single_entity_view_back_button from '@/books-utilities/components/global/Button_components/Side_single_entity_view_back_button';

import { booksorgpic, crossess, orgSvgg } from '@/books-utilities/components/add-company/SvgsAddcompany';
import Appsmenu from '@/headerlayoututils/Appsmenu';
import FullPageModal2 from '@/books-utilities/components/add-company/FullPageModal2';

import CreateOrgNavbar from '@/components/layouts/CreateOrgNavbar';

export const metadata = {
    title: 'Create Organisation | BryxoOne',
};

export default function page({ searchParams }) {
    let getstarted = searchParams?.getstarted ?? null;
    let importing_org = searchParams?.books_org ?? null;
    let step = searchParams?.step ?? 0;
    let gettingready = searchParams?.gettingready || null;
    let isProfile = searchParams?.profile;
    let samecountry = searchParams?.samecountry;
    let business_type = searchParams?.business_type || null;

    return (
        <>
            <FullPageModal2 navbar={<CreateOrgNavbar />}>
                <div className="m-auto grid max-w-[1500px] grid-cols-1 gap-10 px-4  py-10 lg:grid-cols-7  lg:items-start ">
                    <div className="col-span-1 lg:col-span-3 ">
                        {getstarted || step ? (
                            <>
                                <div className="h-full rounded-lg  p-10">
                                    {importing_org ? (
                                        <>
                                            <div className="mx-auto my-10 flex justify-center"> <span>{booksorgpic}</span></div>
                                        </>
                                    ) : (
                                        <>
                                            <Image src={'/books/icons/consoleicon.svg'} alt="Smart Books" width={150} height={80} className="mx-auto my-10" />
                                        </>
                                    )}

                                    <Image src={'/books/images/create/select.webp'} alt="Image" width={546} height={408} className="m-auto w-full px-6 " />
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="mx-auto flex h-full w-full flex-col items-center justify-center  lg:p-10">
                                    <h2 className="my-10 text-lg font-semibold">The Complete Business Platform</h2>
                                    <Image src={'/books/images/create/select.webp'} alt="Smart Books" width={400} height={60} className="m-auto w-full object-contain " />
                                </div>
                            </>
                        )}
                    </div>

                    <>
                        <div className="col-span-1 mx-auto flex w-full flex-col items-center justify-center rounded-[6px] md:col-span-4">
                            <div className={'w-full rounded-[7px] '}>
                                <AddCompanySteps step={step} samecountry={samecountry} business_type={business_type} searchParams={searchParams} />
                            </div>
                        </div>
                    </>
                </div>
            </FullPageModal2>
            {/* direct create org in books */}

            {/* <div className="m-auto grid max-w-[1500px] grid-cols-1 gap-10 px-4 py-24 md:grid-cols-5  md:items-start ">
                <div className="col-span-1 md:sticky md:top-10 lg:col-span-2 ">
                    <div className="hidden rounded-lg border border-slate-200 p-10 md:p-20 lg:block">
                        <Image
                            src={'https://res.cloudinary.com/dkwkl2k35/image/upload/v1718870960/Layer_1_ceimqd.png'}
                            alt="Smart Books"
                            width={400}
                            height={60}
                            className="m-auto w-[300px] object-contain"
                        />

                        <Image src={'/books/images/create/org.webp'} alt="Image" width={546} height={408} className="m-auto mb-10 mt-[80px]  w-full px-6 lg:mb-0 lg:px-0" />
                    </div>
                </div>

                <div className="col-span-1 mx-auto flex w-full flex-col items-center justify-center rounded-2xl bg-white shadow-sm md:col-span-3">
                    <div className="bg-gray w-full rounded-[7px] bg-white px-[25px] xl:px-[55px]">
                      

                        <AddSmartbooksDetails organization={undefined} is_phone_created={true} />
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 px-4 py-5 text-center md:flex-row ">
                <p className="text-md md:text-lg">© 2024, Bryxo. All Rights Reserved.</p>
                <span className="text-md block cursor-pointer text-[#2253FF]  md:text-lg">
                    Privacy Policy
                    <createShare />
                </span>
            </div> */}
            {/* direct create org in books */}
        </>
    );
}
