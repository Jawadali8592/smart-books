import React from 'react';
import SelectTestRealCompany from './SelectTestRealCompany';
import SelectCompanyCountry from './SelectCompanyCountry';
import AddCompanyDetail from './AddCompanyDetail';
import Customizebussiness from './Customizebussiness';
import NotTheBritishCompany from './NotTheBritishCompany';
import axios from 'axios';
import CountriesData from '@/books-utilities/utils/actions/countries_list';
import get_tenant_organization from '@/console-utilities/hooks/get_tenant_orgs';
import { Check_user_incomplete_forms } from '@/books-utilities/utils/user_functions/CheckUserInCompleteForms';
import AddSmartbooksDetails from './AddSmartbooksDetails';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import { console_create_orgs_page_path } from '@/books-utilities/links/ALL_links';
import Link from 'next/link';
import Image from 'next/image';
import { plusaddcompany } from './SvgsAddcompany';
import { fetchIpData } from '@/books-utilities/utils/helper_functions/IpFunctions/Current_IpData';
import { fetchTimeZones } from '@/books-utilities/utils/helper_functions/IpFunctions/timeZones';

async function getConsoleOrgs() {
    try {
        let UserAllCompanies = await get_tenant_organization();

        if (!UserAllCompanies?.data?.length) {
            return null;
        }

        return UserAllCompanies.data;
    } catch (error) {
        console.error('Error fetching companies:', error);
        return null;
    }
}

export default async function AddCompanySteps({ step, samecountry, business_type, searchParams }) {
    let user_session = (await loggeduser()) || null;

    // const ipData = await fetchIpData();

    let consoleOrgId = searchParams?.console_org_id || null;
    let getstarted = searchParams?.getstarted ?? null;
    let missingformstep = searchParams?.missingformstep || null;
    let isCreateBooksOrg = searchParams?.books_org || null;
    let consoleorg = undefined;
    if (consoleOrgId) {
        let getconsoleorgs = await getConsoleOrgs();
        if (getconsoleorgs && Array.isArray(getconsoleorgs) && getconsoleorgs.length > 0) {
            consoleorg = getconsoleorgs.find((obj) => obj.id == consoleOrgId);
        }
    }
    if (missingformstep) {
        let incompletedata = await Check_user_incomplete_forms('getformdata');
        if (incompletedata) {
            consoleorg = incompletedata;
        }
    }
    // if condition that user misses a step than add

    // const countrylist = await CountriesData();

    if (!step && !getstarted) {
        return (
            <>
                {' '}
                <div className="my-auto rounded-md border dark:border-dark border-slate-200 p-10 md:p-20">
                    <div className="mb-20 ">
                        <Image src={'/books/icons/consoleicon.svg'} alt="Smart Books" width={150} height={80} className="mx-auto" />
                    </div>
                    <div className="mb-20 mt-5 flex flex-col items-center gap-10">
                        <h1 className="text-[18px] t font-semibold dark:text-dark-light">Welcome {user_session?.user?.firstname || user_session?.user?.lastname}!</h1>
                        <p className="text-Dark-Light text-center dark:text-dark-light">You are one step away from getting started with Bryxo.</p>
                        <Link href={console_create_orgs_page_path + '?getstarted=true'} className="btn btn-primary gap-1">
                            {plusaddcompany} Get Started
                        </Link>

                        <span className="text-center text-[14px] dark:text-dark-light font-bold text-[#888EA8]">
                            Set up your organization to unlock the full potential of BryxoOne and start
                            <br /> managing your business seamlessly.
                        </span>
                    </div>
                </div>
            </>
        );
    } else if (!step && getstarted) {
        return <SelectCompanyCountry user_session={user_session} countrylist={[]} step={step} />;
        // return <SelectTestRealCompany step={step} />;
    } else if (step == 1 || step == 2 || step == 3 || step == 4) {
        return (
            <AddCompanyDetail
                countrylist={[]}
                step={step}
                samecountry={samecountry}
                consoleorg={consoleorg}
                isCreateBooksOrg={isCreateBooksOrg}
                missingformstep={missingformstep}
                user_session={user_session}
            />
        );
    }
    // } else if (step == 3) {
    //     // } else {
    //     //   return (
    //     //     <NotTheBritishCompany
    //     //       countrylist={[]}
    //     //       step={step}
    //     //       samecountry={samecountry}
    //     //     />
    //     //   );
    //     // }
    // } else if (step == 4) {
    //     // return <Customizebussiness countrylist={[]} step={step} samecountry={samecountry} />;
    //     return <AddSmartbooksDetails organization={null} />;
    // }
}
