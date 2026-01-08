import React from 'react';
import { LeftIconforSelectCompnay, PlusIconforSelectCompnay } from '../global/SVGS/AllSvgs';
import Link from 'next/link';
import TextComponent from './TextComponent';
import CompanyCard from './CompanyCard';
import { console_create_orgs_page_path } from '@/books-utilities/links/ALL_links';
import get_tenant_organization from '@/console-utilities/hooks/get_tenant_orgs';
import FormToSelectInBooks from '../console-orgs/select-for-books/FormToSelectInBooks';
import Image from 'next/image';
import { booksorgpic } from '../add-company/SvgsAddcompany';

async function getUserOrgs() {
    let UserAllCompanies = [];

    try {
        UserAllCompanies = await get_tenant_organization();

        if (!UserAllCompanies?.data?.length) {
            return null;
        }

        return UserAllCompanies;
    } catch (error) {
        console.error('Error fetching companies:', error);
        return null;
    }
}

const SelectCompany = async () => {
    const UserAllCompanies = await getUserOrgs();

    return (
        <div className="h-[700px] rounded-lg border dark:border-dark border-slate-300 p-3">
            <div className="flex items-end justify-end pt-4 ">
                {/* <Link
          href={"/"}
          className="flex items-center justify-center gap-2 bg-white p-1 px-3 border rounded-[7px]"
        >
          {LeftIconforSelectCompnay}
          <p className="text-[12px] md:text-[16px] font-helvatica">Back</p>
        </Link> */}
                {/* <Link
          href={console_create_orgs_page_path}
          className="flex items-center justify-center gap-2 bg-[#4361EE] py-2 px-3 border rounded-[7px]"
        >
          {PlusIconforSelectCompnay}
          <p className="text-sm text-white font-helvatica">
            Add Organisation
          </p>
        </Link> */}
            </div>
            {/* <div className="mt-8">
        <TextComponent />
      </div>
      <div className="mt-5">
        <CompanyCard />
      </div> */}

            <div className="mx-auto w-full  xl:px-5 py-10 md:w-[80%]">
              <div className='mx-auto w-fit'>

               {booksorgpic}
              </div>
                {/* <Image src={'/books/icons/consoleicon.svg'} alt="Smart Books" width={150} height={80} className="mx-auto my-10" /> */}
                <div className="mb-5">
                    <h2 className="mx-auto my-3 text-center text-lg font-semibold mt-14">Choose Your Organization</h2>

                    <p className="my-3 text-center text-light_grey text-[14px] font-bold">Select an organization to proceed with the signup for Smart Books. If your organization isn’t listed, you can add a new one.</p>
                </div>

                <FormToSelectInBooks orgs={UserAllCompanies} />
            </div>
        </div>
    );
};

export default SelectCompany;
