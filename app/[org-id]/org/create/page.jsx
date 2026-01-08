import React from 'react';
import Image from 'next/image';
import AddSmartbooksDetails from '@/books-utilities/components/add-company/AddSmartbooksDetails';
import getpath from '@/books-utilities/utils/actions/get_path';
import get_tenant_organization from '@/console-utilities/hooks/get_tenant_orgs';
import { getOrgIdfromURL } from '@/books-utilities/utils/actions/org/OrgIdfromURL';

const getOrgData = async () => {
    
    const getOrgsDataFromConsoleDb = await get_tenant_organization();

    const currentOrgId = await getOrgIdfromURL();
    // console.log(currentOrgId)

    // Find and return the organization data that matches the current org ID from the URL
    const orgData = getOrgsDataFromConsoleDb?.data?.find((item) => item.id === currentOrgId);

    return orgData;
};

const Page = async () => {
    const orgData = await getOrgData();

    return (
        <>
            <div className="m-auto grid max-w-[1500px] grid-cols-1 gap-10 px-4 py-5 md:grid-cols-5  md:items-start ">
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
                        <AddSmartbooksDetails organization={orgData} />
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 px-4 py-5 text-center md:flex-row ">
           
            </div>
        </>
    );
};

export default Page;
