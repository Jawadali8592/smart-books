import Add_new_customer_btn from '@/books-utilities/components/global/Link/Add_new_customer_btn';
import { CompanySelectDropDownplus, searchIcon, white_plus_svg, whiteadd } from '@/books-utilities/components/global/SVGS/AllSvgs';
import { add_new_customer_key, add_new_product_modal_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import React, { memo, useRef } from 'react';
import OutsideClickHandler from 'react-outside-click-handler';
import Fetched_Products from './Fetched_Products_dropdown';

const Product_dropdown = ({ setProducts_dropdown }) => {
    const divref = useRef(null);

    return (
        <>
            <div className="absolute left-0 top-[100%] z-40 w-[250px] rounded-md border border-slate-300 bg-white p-2 shadow-md dark:bg-black md:w-[350px]" ref={divref}>
                <div>
                    <Fetched_Products />
                </div>

                <div>
                    <Add_new_customer_btn
                        btnstyle={'flex mx-auto w-[95%] justify-center p-2 mx-2 my-[10px] rounded-md bg-primary items-center'}
                        text_style={'text-[14px] md:text-[16px] font-helvatica text-white'}
                        text={'Add New Item'}
                        icon={whiteadd}
                        keycode={add_new_product_modal_key}
                    />
                </div>
            </div>

            <OutsideClickHandler
                onOutsideClick={(event) => {
                    if (!divref.current.contains(event.target)) {
                        setProducts_dropdown(null);
                    }
                }}
            ></OutsideClickHandler>
        </>
    );
};

export default memo(Product_dropdown);
