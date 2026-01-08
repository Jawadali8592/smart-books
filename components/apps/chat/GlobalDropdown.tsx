'use client';
import { ArrowDropDownSvg, ArrowDropDownSvgwhite } from '@/components/GlobalSvg';
import React, { useState } from 'react';

export default function GlobalDropdown(props: any, forwardedRef: any) {
    const [visibility, setVisibility] = useState<any>(false);
    return (
        <div className="transition-all delay-200">
            <div
                className={props.className ? props.className : 'flex cursor-pointer items-center justify-between border-t px-2 py-2'}
                onClick={() => {
                    setVisibility(!visibility);
                }}
            >
                {props.button}
                <div className={`${visibility ? 'rotate-180' : ''}`}>
                    <div className="dark:hidden">{ArrowDropDownSvg}</div>
                    <div className="hidden dark:flex">{ArrowDropDownSvgwhite}</div>
                </div>
            </div>
            <div className={`${visibility ? 'max-w-[600px] overflow-auto' : 'max-h-0 overflow-hidden'}`}>{props.children}</div>
        </div>
    );
}
