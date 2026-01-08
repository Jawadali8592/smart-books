'use client';
import Global_listing_page_heading from '@/books-utilities/components/global/main_header/Global_listing_page_heading';
import Add_new_customer_btn from '@/books-utilities/components/global/Link/Add_new_customer_btn';

import { add_new_customer_key, add_new_supplier_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import Dropdown from '@/components/dropdown';
import { useSelector } from 'react-redux';
import IconPlus from '@/components/icon/icon-plus';
import useContactModule from '@/store/module-hooks/ContactAccess';
import DropDownWrapper from '@/components/global/DropDownWrapper';
import ThreeDotsSvg from '../../invoices/all/list_invoice_one/svg/ThreeDotsSvg';
import ExportListsComponent from '../../global/print-pdf/ExportListsComponent';

const Allcontacts_page_header = () => {
    var isCreate = useContactModule('create_customer');
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    const side_buttons = (
        <>
            <div className="flex flex-wrap items-center justify-center gap-4 md:flex-nowrap md:justify-end">
                <div className="inline-flex">
                    {isCreate && (
                        <>
                            <button className="btn btn-primary ltr:rounded-r-none rtl:rounded-l-none">New</button>

                            <div className="dropdown">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                    btnClassName="btn dropdown-toggle btn-primary ltr:rounded-l-none rtl:rounded-r-none border-l-[#4468fd] before:border-[5px] before:border-l-transparent before:border-r-transparent before:border-t-inherit before:border-b-0 before:inline-block before:border-t-white-light h-full"
                                    button={<span className="sr-only">New</span>}
                                >
                                    <ul className="!min-w-[250px] p-2">
                                        <li className=" mx-2 ">
                                            <Add_new_customer_btn
                                                btnstyle={'hover:!bg-primary !rounded-[6px] hover:!text-white'}
                                                text_style={''}
                                                text={'New Customers'}
                                                icon={<IconPlus />}
                                                keycode={add_new_customer_key}
                                            />
                                        </li>
                                        <li className="mx-2 !rounded-[6px]">
                                            <Add_new_customer_btn
                                                btnstyle={'hover:!bg-primary !rounded-[6px] hover:!text-white'}
                                                text_style={''}
                                                text={'New Supplier'}
                                                icon={<IconPlus />}
                                                keycode={add_new_supplier_key}
                                            />
                                        </li>
                                    </ul>
                                </Dropdown>
                            </div>
                        </>
                    )}
                </div>

                <DropDownWrapper iconOrText={<ThreeDotsSvg />}>
                    <li>
                        <ExportListsComponent />
                    </li>
                </DropDownWrapper>
            </div>
        </>
    );
    return (
        <>
            <div className="mt-6 rounded-md bg-white p-4 px-6 py-4 shadow-cardbox  dark:border-[#191e3a] dark:bg-black">
                <div className=" mt-3 flex  flex-wrap items-center  justify-between  gap-4 md:flex-nowrap">
                    <div className="flex flex-col items-center gap-2  md:items-start ">
                        <div className="flex items-center gap-3 dark:text-dark-light">
                            <svg height="24" width="24" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M19 19H5V5H19M19 3H5C4.46957 3 3.96086 3.21071 3.58579 3.58579C3.21071 3.96086 3 4.46957 3 5V19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H19C19.5304 21 20.0391 20.7893 20.4142 20.4142C20.7893 20.0391 21 19.5304 21 19V5C21 4.46957 20.7893 3.96086 20.4142 3.58579C20.0391 3.21071 19.5304 3 19 3ZM16.5 16.25C16.5 14.75 13.5 14 12 14C10.5 14 7.5 14.75 7.5 16.25V17H16.5M12 12.25C12.5967 12.25 13.169 12.0129 13.591 11.591C14.0129 11.169 14.25 10.5967 14.25 10C14.25 9.40326 14.0129 8.83097 13.591 8.40901C13.169 7.98705 12.5967 7.75 12 7.75C11.4033 7.75 10.831 7.98705 10.409 8.40901C9.98705 8.83097 9.75 9.40326 9.75 10C9.75 10.5967 9.98705 11.169 10.409 11.591C10.831 12.0129 11.4033 12.25 12 12.25Z"
                                    fill="currentColor"
                                />
                            </svg>

                            <h2 className="text-[18px] font-[600]">Contacts</h2>
                        </div>
                    </div>
                    <div className=" ">
                        <div className="dropdown">{side_buttons}</div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Allcontacts_page_header;
