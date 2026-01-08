'use client';

import Global_listing_page_heading from '@/books-utilities/components/global/main_header/Global_listing_page_heading';
import Listings_page_header from '@/books-utilities/components/global/main_header/Listings_page_header';
import Add_new_customer_btn from '@/books-utilities/components/global/Link/Add_new_customer_btn';
import { dot, exp, feedback, imp, plu, thredot, white_plus_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';

import main_url_hook from '@/books-utilities/context/main_url_states';
import { add_new_product_modal_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';

import React from 'react';

import InvoiceSvg from '@/books-utilities/components/invoices/all/list_invoice_one/svg/InvoiceSvg';
import { useSelector } from 'react-redux';
import Dropdown from '@/components/dropdown';
import ThreeDotsSvg from '@/books-utilities/components/invoices/all/list_invoice_one/svg/ThreeDotsSvg';
import DropDownWrapper from '@/components/global/DropDownWrapper';
import ExportListsComponent from '@/books-utilities/components/global/print-pdf/ExportListsComponent';

const Items_page_header = ({ mobile_view }) => {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    const { main_url } = main_url_hook();
    const heading_component = <Global_listing_page_heading heading={'Items'} />;
    const side_buttons = (
        <>
            {/* <Global_add_new_button text={"New"} link={main_url + add_new_items_path}/> */}
            <div className="flex-wrap items-center justify-center gap-2 md:flex md:flex-nowrap md:justify-end">
                <Add_new_customer_btn
                    btnstyle={'btn btn-primary'}
                    text_style={'text-[14px]  font-helvatica text-white'}
                    text={'Add New'}
                    icon={plu}
                    keycode={add_new_product_modal_key}
                />

                {mobile_view ? <></> : (
                    <>
                        <div className="flex gap-4">
                            {/* <div className="dropdown">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                    btnClassName="btn shadow-none dropdown-toggle gap-3"
                                    button={
                                        <>
                                            {imp}
                                            <h2>Import</h2>
                                        </>
                                    }
                                >
                                    <ul className="!min-w-[170px]">
                                        <li className="group mx-2  rounded-[6px] hover:bg-primary">
                                            <button className=" group-hover:text-white" type="button">
                                                Items
                                            </button>
                                        </li>
                                        <li className="group mx-2  rounded-[6px] hover:bg-primary">
                                            <button className=" group-hover:text-white" type="button">
                                                Opening Balances
                                            </button>
                                        </li>
                                    </ul>
                                </Dropdown>
                            </div> */}

                            {/* <div className="dropdown">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                    btnClassName="btn shadow-none dropdown-toggle gap-3"
                                    button={
                                        <>
                                            {exp}
                                            <h2>Export</h2>
                                        </>
                                    }
                                >
                                    <ul className="!min-w-[170px]">
                                        <li className="group mx-2  rounded-[6px] hover:bg-primary">
                                            <button className=" group-hover:text-white" type="button">
                                                CSV
                                            </button>
                                        </li>
                                        <li className="group mx-2  rounded-[6px] hover:bg-primary">
                                            <button className=" group-hover:text-white" type="button">
                                                PDF
                                            </button>
                                        </li>
                                    </ul>
                                </Dropdown>
                            </div> */}

                            {/* <div className="dropdown">
                                <Dropdown placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`} btnClassName="  dropdown-toggle  p-2" button={<>{thredot}</>}>
                                    <ul className="!min-w-[270px]">
                                        <li className="group mx-2  rounded-[6px] hover:bg-primary">
                                            <button className=" justify-between group-hover:text-white" type="button">
                                                Inventory Item List report
                                                {dot}
                                            </button>
                                        </li>
                                        <li className="group mx-2  rounded-[6px] hover:bg-primary">
                                            <button className=" justify-between group-hover:text-white" type="button">
                                                Inventory Item Summary report
                                                {dot}
                                            </button>
                                        </li>

                                        <li className="group mx-2  rounded-[6px] hover:bg-primary">
                                            <button className=" gap-3 group-hover:text-white " type="button">
                                                {feedback}
                                                Give feedback
                                            </button>
                                        </li>
                                    </ul>
                                </Dropdown>
                            </div> */}
                        </div>
                    </>
                )}
            {!mobile_view && (


                <DropDownWrapper iconOrText={<ThreeDotsSvg />}>
                
                    <li>
                        <ExportListsComponent />
                    </li>
                </DropDownWrapper>
            )}
            </div>
        </>
    );
    return (
        <>
            <Listings_page_header svg={<InvoiceSvg />} heading={heading_component} buttons={side_buttons} />
        </>
    );
};

export default Items_page_header;