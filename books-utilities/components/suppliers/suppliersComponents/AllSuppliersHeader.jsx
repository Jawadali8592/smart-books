'use client';
import Global_listing_page_heading from '../../global/main_header/Global_listing_page_heading';
import Add_new_customer_btn from '../../global/Link/Add_new_customer_btn';
import { add_new_supplier_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import IconPlus from '@/components/icon/icon-plus';
import { useSelector } from 'react-redux';
import useContactModule from '@/store/module-hooks/ContactAccess';

const AllSuppliersHeader = () => {
    var isCreate = useContactModule('create_customer');

    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    const heading_component = <Global_listing_page_heading heading={'Suppliers'} />;
    const side_buttons = (
        <>
            <Add_new_customer_btn btnstyle={'btn btn-primary'} text_style={''} text={'New Suppliers'} icon={<IconPlus />} keycode={add_new_supplier_key} />
        </>
    );
    return (
        <>
                      <div className=" flex flex-wrap items-center justify-center gap-4  md:flex-nowrap lg:justify-between  rounded-md bg-white p-4 px-6 py-6 shadow-cardbox  dark:border-[#191e3a] dark:bg-black">
                <div className="flex flex-col items-center gap-2  md:items-start ">{heading_component}</div>

                {isCreate && (
                    <div className=" hidden items-center gap-2 md:flex">
                        <div className="dropdown">{side_buttons}</div>
                    </div>
                )}
            </div>
        </>
    );
};

export default AllSuppliersHeader;
