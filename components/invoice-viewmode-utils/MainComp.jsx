'use client';
import { useSelector, useDispatch } from 'react-redux';
import { ViewinvoiceSidebar } from '@/store/themeConfigSlice';

import JournalComponent from '@/components/invoice-viewmode-utils/JournalComponent';
import Profilecomponent from '@/components/invoice-viewmode-utils/Profilecomponent';
import ViewModeButtons from '@/components/invoice-viewmode-utils/ViewModeButtons';
import ViewModeSidebar from '@/components/invoice-viewmode-utils/ViewModeSidebar';
import React, { useEffect } from 'react';
import { closedsidebar } from '@/books-utilities/components/global/SVGS/AllSvgs';

export default function MainComp() {
    const isSidebarOpen = useSelector((state) => state.themeConfig.viewSidebar);
    const dispatch = useDispatch();

    useEffect(() => {
        // Prevent scrolling on the body when the sidebar is open
        // document.body.style.overflow = isSidebarOpen ? 'hidden' : 'auto';
    }, [isSidebarOpen]);

    return (
        <div>
            <div className="grid  grid-cols-10 gap-5">
                {/* Profile Component */}
                <div className={`${isSidebarOpen ? 'col-span-2' : 'col-span-3'} h-full max-h-[700px] bg-white p-3 shadow-sm`}>
                    <Profilecomponent />
                </div>

                {/* Main Content */}
                <div className={`${isSidebarOpen ? 'col-span-5' : 'col-span-6'} transition-all duration-700`}>
                    <ViewModeButtons />
                    <div className="mt-3 h-[620px] bg-white shadow-md">.</div>
                    <div className="mt-3 bg-white shadow-md">
                        <JournalComponent />
                    </div>
                </div>
                {!isSidebarOpen && (
                    <div className="absolute right-6 top-16 z-10 ">
                        <button className="bg-blue-500 flex items-center justify-center rounded px-4 py-2 text-white" onClick={() => dispatch(ViewinvoiceSidebar())}>
                            {closedsidebar}
                        </button>
                    </div>
                )}
                {/* Sidebar Container */}
                <div className="relative col-span-3 h-full w-full overflow-hidden ">
                    {/* Toggle Button */}

                    {/* Sidebar */}
                    <div
                        className={`absolute right-0 top-0 h-full w-full bg-white p-4 shadow-lg transition-all duration-300 ${
                            isSidebarOpen ? 'visibility-visible translate-x-0' : 'visibility-hidden translate-x-full'
                        }`}
                    >
                        <ViewModeSidebar />
                    </div>
                </div>
            </div>
        </div>
    );
}
