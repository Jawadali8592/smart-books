// import AddCompanySteps from "@/components/add-company/AddCompanySteps";
import SelectCompany from '@/books-utilities/components/selectcompany/SelectCompany';
import get_tenant_organization from '@/console-utilities/hooks/get_tenant_orgs';
import Image from 'next/image';
import React from 'react';
import Link from 'next/link';
import { console_create_orgs_page_path } from '@/books-utilities/links/ALL_links';
import { redirect } from 'next/navigation';
import FullPageModal2 from '@/books-utilities/components/add-company/FullPageModal2';
import CreateOrgNavbar from '@/components/layouts/CreateOrgNavbar';

export const metadata = {
    title: 'Manage Organisation | BryxoOne',
};

async function tenantOrganizations() {
    const res = await get_tenant_organization();
    return res;
}

export default async function page() {
    const tenantOrgs = await tenantOrganizations();

    // console.log(tenantOrgs)

    if (tenantOrgs?.payload?.length < 1) {
        // console.log('redirect')
        redirect(console_create_orgs_page_path);
        return;
    }

    return (
        <>


            {tenantOrgs?.payload?.length < 1 ? (
                <></>
            ) : (

                <FullPageModal2 navbar={<CreateOrgNavbar/>}>
                <div className="container mt-[100px] grid grid-cols-1 items-center gap-[10px] md:px-[50px] md:items-start md:gap-[10px] lg:grid-cols-2 xl:px-[100px] pb-8">
                    <div className="h-full">
                    <h2 className="my-10 text-lg mx-auto text-center font-semibold">The Complete Business Platform</h2>
                        <Image src={'/books/images/create/select.webp'} alt="Smart Books" width={400} height={60} className="m-auto w-full object-contain" />
                    </div>
                    <div className="mx-auto flex w-full max-w-[758px] flex-col items-center justify-center">
                        <div className="bg-gray w-full rounded-[7px] px-[15px] xl:px-[30px]">
                            <SelectCompany />
                        </div>
                    </div>
                </div>
                </FullPageModal2>
            )}
        </>
    );
}
