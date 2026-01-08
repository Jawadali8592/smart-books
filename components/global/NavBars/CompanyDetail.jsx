'use client';
import React, { useEffect, useState, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import Dropdown from '@/components/dropdown';
import get_current_company from '@/books-utilities/utils/actions/current_company';
import { CompanySelectDropDownArrow, CompanySelectDropDownEdit, CompanySelectDropDownSetting, CompanySelectDropDownplus } from '../../../books-utilities/components/global/SVGS/AllSvgs';

export default function CompanyDetail() {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    const [company, setCompany] = useState(null);

   
    const get_company = useCallback(async () => {
        if (!company) { 
            // try {
            //     let fetchedCompany = await get_current_company();
            //     setCompany(fetchedCompany);
            // } catch (error) {
            //     console.error(error);
            // }
        }
    }, [company]);

    useEffect(() => {
        // get_company();
    }, [get_company]);

    // Use useMemo to avoid re-creating the icons (or static elements) on every render
    const dropdownLinks = useMemo(() => (
        <ul className="!min-w-[170px]">
            <Link href={'/org/select-company'} className="flex w-full items-center gap-[5px] p-[10px] text-[12px] font-[400] hover:bg-pink">
                <span>{CompanySelectDropDownSetting}</span>
                <span>Manage companies</span>
            </Link>
            <Link href={'/org/create'} className="flex w-full items-center gap-[5px] p-[10px] text-[12px] font-[400] hover:bg-pink">
                <span>{CompanySelectDropDownplus}</span>
                <span>Add a new company</span>
            </Link>
            <Link href={'#'} className="flex w-full items-center gap-[5px] p-[10px] text-[12px] font-[400] hover:bg-pink">
                <span>{CompanySelectDropDownEdit}</span>
                <span>Register a company</span>
            </Link>
        </ul>
    ), []);

    return (
        <div className="dropdown">
            <Dropdown
                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                btnClassName="border border-slate-300 px-3 py-2 rounded-lg dropdown-toggle"
                button={<>{company?.name ?? ''}</>}
            >
                {dropdownLinks}
            </Dropdown>
        </div>
    );
}
