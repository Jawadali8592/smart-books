'use client';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React from 'react';

const CreateManuallyLink = () => {
    const searchParams = useSearchParams();

    const { push, replace, back } = useRouter();
    const pathname = usePathname();
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    return (
        <>
            <div className="mt-[30px] text-xs font-[400] text-slate-400">
                If you can’t find the company.
                <span
                    onClick={() => {
                        current.delete('samecountry');
                        const search = current.toString();
                        const query = search ? `?${search}` : '';
                        push(`${pathname}${query}`);
                    }}
                    className="cursor-pointer text-[#2253FF]"
                >
                    Add company details manually
                </span>{' '}
                instead
            </div>
        </>
    );
};

export default CreateManuallyLink;
