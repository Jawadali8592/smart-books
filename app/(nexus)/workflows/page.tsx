import ComponentsAppsScrumBoard from '@/components/apps/scrumboard/ComponentsAppsScrumBoard';
import { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';

export const metadata: Metadata = {
    title: 'Scrumboard',
};

const ScrumBoard = () => {
    return (
        <div className="p-2 md:p-4">
            <span>
                <Link href={'#'} className="text-primary">
                    Nexus .{' '}
                </Link>
                Workflow Board
            </span>
            <div className="mt-3.5">
                <ComponentsAppsScrumBoard modal={null} setModal={null}/>
            </div>
        </div>
    );
};

export default ScrumBoard;
