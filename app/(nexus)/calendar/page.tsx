import ComponentsAppsCalendar from '@/components/apps/calendar/components-apps-calendar';
import { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';

export const metadata: Metadata = {
    title: 'Calendar',
};

const Calendar = () => {
    return (
        <div className="p-2 md:p-4">
            <span>
                <Link href={'#'} className="text-primary">
                    Nexus .{' '}
                </Link>
                Calendar
            </span>
            <div className="mt-3.5">
                <ComponentsAppsCalendar />
            </div>
        </div>
    );
};

export default Calendar;
