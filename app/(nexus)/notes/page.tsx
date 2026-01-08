import ComponentsAppsNotes from '@/components/apps/notes/components-apps-notes';
import { Metadata } from 'next';
import Link from 'next/link';

import React from 'react';

export const metadata: Metadata = {
    title: 'Notes',
};

const Notes = () => {
    return (
        <div className="p-2 md:p-4">
            <span>
                <Link href={'#'} className="text-primary">
                    Nexus .{' '}
                </Link>
                Notes
            </span>
            <div className="mt-3.5">
                <ComponentsAppsNotes />
            </div>
        </div>
    );
};

export default Notes;
