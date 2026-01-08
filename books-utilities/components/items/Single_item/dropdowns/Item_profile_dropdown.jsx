'use client';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'sonner';
import Delete_item from '../actions_buttons/Delete_item';

const Item_profile_dropdown = ({ item }) => {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    return (
        <>
            <div className="dropdown">
                <Dropdown
                    placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                    btnClassName="shadow-none btn dropdown-toggle"
                    button={
                        <>
                            More
                            <span>
                                <IconCaretDown className="inline-block ltr:ml-1 rtl:mr-1" />
                            </span>
                        </>
                    }
                >
                    <ul className="!min-w-[170px] px-2">
                        <li className=' rounded-[6px] hover:!text-white  mx-2'>
                            <Delete_item item={item} />
                        </li>
                    </ul>
                </Dropdown>
            </div>
        </>
    );
};

export default Item_profile_dropdown;
