'use client';
import custom_router_hook from '@/books-utilities/context/custom_router';
import { NotificationAndReminderSettingsLinks, OrganisationSettingsLinks, TaxesSettingsLinks } from '@/books-utilities/JSON/settingsSidebarOptions';
import IconBook from '@/components/icon/icon-book';
import IconSettings from '@/components/icon/icon-settings';
import IconX from '@/components/icon/icon-x';
import React from 'react';
import DynamicLinkCover from '../global/Link_component/DynamicLinkCover';
import main_url_hook from '@/books-utilities/context/main_url_states';

const MainSettings = () => {
    const { start_routing } = custom_router_hook();
    const { main_url } = main_url_hook();
    const data = [OrganisationSettingsLinks , TaxesSettingsLinks , NotificationAndReminderSettingsLinks];
    return (
        <>
            <div className="container">
                <div className="panel my-5 flex items-center justify-between p-5">
                    <h1 className="flex  gap-1 text-xl font-bold">
                        <IconSettings className="" /> <span>All Settings</span>
                    </h1>
                    <button
                        onClick={() => {
                            start_routing('', 'back');
                        }}
                    >
                        <IconX className="font-bold text-danger" />
                    </button>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-4 lg:grid-cols-5">
                    {data?.map((obj, index) => {
                        return (
                            <div key={index}>
                                <div className="panel h-full p-5">
                                    <div className="mb-5 flex items-center gap-2">
                                        <span>{obj?.headingSvg}</span>
                                        <h2 className="text-lg font-bold">{obj?.heading || ''}</h2>
                                    </div>
                                    <ul>
                                        {obj?.links?.map((link) => {
                                            return (
                                                <>
                                                    <DynamicLinkCover
                                                        link={main_url + link?.href || '#'}
                                                        className="block w-full p-2 text-start font-semibold hover:bg-primary-light hover:text-primary"
                                                        type="button"
                                                    >
                                                        {link?.title || ''}
                                                    </DynamicLinkCover>
                                                </>
                                            );
                                        })}
                                    </ul>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </>
    );
};

export default MainSettings;
