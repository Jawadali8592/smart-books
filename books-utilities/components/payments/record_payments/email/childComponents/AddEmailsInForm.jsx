import Fetch_customers_dropdowns from '@/books-utilities/components/customers/advance_dropdowns/Fetch_customers_dropdowns';
import Add_new_customer_btn from '@/books-utilities/components/global/Link/Add_new_customer_btn';
import { add_new_customer_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import IconPlus from '@/components/icon/icon-plus';
import IconPlusCircle from '@/components/icon/icon-plus-circle';
import React, { useState } from 'react';
import ClickAwayListener from 'react-click-away-listener';

const AddEmailsInForm = ({ on_select }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdown_click_away_listener = (e) => {
        if (e.target.id == 'toggle_id') {
            return;
        }
        if (isOpen) {
            setIsOpen(false);
        }
    };
    return (
        <>
            <div className="relative w-full ">
                <div
                    className="my-auto flex h-full w-full cursor-pointer items-center p-1"
                    id="toggle_id"
                    onClick={() => {
                        setIsOpen(!isOpen);
                    }}
                >
                    <IconPlusCircle className="my-auto h-6 w-6" />
                </div>

                {isOpen && (
                    <ClickAwayListener onClickAway={(event) => dropdown_click_away_listener(event)}>
                        <div className="absolute  z-10 mt-1 w-full rounded-md border bg-white p-[10px] py-1 shadow-lg dark:bg-black">
                            <Fetch_customers_dropdowns
                                setIsOpen={setIsOpen}
                                on_select={(obj) => {
                                    on_select(obj);
                                }}
                                contact_type={'customer'}
                            />
                            <Add_new_customer_btn
                                btnstyle={'flex mx-auto w-[95%] justify-center p-2 mx-2 my-[10px] rounded-md items-center'}
                                text_style={'text-[14px] md:text-[16px] font-helvatica text-info'}
                                text={'Add New Customer'}
                                icon={<IconPlus className="h-5 w-5 text-info" />}
                                keycode={add_new_customer_key}
                            />
                        </div>
                    </ClickAwayListener>
                )}
            </div>
        </>
    );
};

export default AddEmailsInForm;
