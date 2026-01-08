import { DropDownDownArrow, DropDownDownArrowwhite } from '@/books-utilities/components/global/SVGS/AllSvgs';
import React, { useState } from 'react';

export default function SettingDropdown({ head, options = [] }) {
    const [drop, setDrop] = useState(false);
    return (
        <div>
            <div onClick={() => setDrop(!drop)} className="flex cursor-pointer items-center justify-between gap-4 p-4 hover:bg-primary hover:bg-opacity-10">
                <div>
                    <p className="text-[16px] font-semibold">{head}</p>
                    <p className="opacity-60">In-App, Email, SMS, Push, Chat</p>
                </div>
                <div className={`${drop ? 'rotate-180' : ''} transition-all delay-100`}>
                    <span className="dark:hidden">{DropDownDownArrow}</span>
                    <span className="hidden dark:block">{DropDownDownArrowwhite}</span>
                </div>
            </div>
            <div className={`${drop ? 'max-h-[900px]' : 'max-h-0'} w-full overflow-hidden transition-all delay-100`}>
                <div className="p-4">
                    {options.map((opt, i) => (
                        <div className="group flex w-full cursor-pointer items-center justify-between p-2">
                            <div className="flex items-center gap-3 opacity-50 group-hover:opacity-100">
                                {opt.svg}
                                <p className="text-[16px]">{opt.text}</p>
                            </div>
                            <label className="relative h-5 w-9">
                                <input
                                    id="custom_switch_checkbox1"
                                    type="checkbox"
                                    className="custom_switch peer absolute top-0 z-10 h-full w-full cursor-pointer opacity-0 ltr:left-0 rtl:right-0"
                                    // onChange={() => setStatus(!status)}
                                />
                                <span className="outline_checkbox bg-icon block h-full rounded-full border-2 border-[#ebedf2] bg-[#ebedf2] before:absolute before:bottom-1 before:h-3 before:w-3 before:rounded-full before:bg-white before:bg-center before:bg-no-repeat before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:border-white-dark dark:before:bg-white-dark ltr:before:left-1 ltr:peer-checked:before:left-5 rtl:before:right-1 rtl:peer-checked:before:right-3"></span>
                            </label>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
