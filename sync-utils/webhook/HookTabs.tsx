'use client';
import React, { useState } from 'react';
import AuthSvg from '../svg/AuthSvg';

import FieldSvg from '../svg/FieldSvg';
import WebHook from './WebHook';

export default function HookTabs() {
    const [tab, setTab] = useState<boolean>(false);

    return (
        <div className="w-full">
            <div className="flex w-full border-b">
                <button
                    type="button"
                    onClick={() => {
                        setTab(false);
                    }}
                    className={`flex translate-y-0.5 items-center gap-2 border-b p-3 hover:border-primary hover:text-primary ${tab === false && 'border-primary text-primary'}`}
                >
                    <AuthSvg />
                    <p>Webhook</p>
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setTab(true);
                    }}
                    className={`flex translate-y-0.5 items-center gap-2 border-b p-3 hover:border-primary hover:text-primary ${tab === true && 'border-primary text-primary'}`}
                >
                    <FieldSvg />
                    <p>Field Mapping</p>
                </button>
            </div>
            {tab ? '' : <WebHook />}
        </div>
    );
}
