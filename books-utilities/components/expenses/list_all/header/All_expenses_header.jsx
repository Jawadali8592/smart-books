'use client';
import Expense_page_header from '@/books-utilities/components/global/main_header/Expense_page_header';
import Global_add_new_button from '@/books-utilities/components/global/main_header/Global_add_new_button';
import Global_listing_page_heading from '@/books-utilities/components/global/main_header/Global_listing_page_heading';
import Listings_page_header from '@/books-utilities/components/global/main_header/Listings_page_header';
import ExportListsComponent from '@/books-utilities/components/global/print-pdf/ExportListsComponent';
import InvoiceSvg from '@/books-utilities/components/invoices/all/list_invoice_one/svg/InvoiceSvg';
import ThreeDotsSvg from '@/books-utilities/components/invoices/all/list_invoice_one/svg/ThreeDotsSvg';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { add_expenses_path } from '@/books-utilities/links/ALL_links';
import DropDownWrapper from '@/components/global/DropDownWrapper';
import useExpenseModule from '@/store/module-hooks/ExpenseAccess';

const All_expenses_header = ({ mobile_view }) => {
    const { main_url } = main_url_hook();
    var isCreate = useExpenseModule('create_expense');

    const heading_component = <Global_listing_page_heading heading={`${mobile_view ? 'All Expenses' : ' Expenses'}   `} />;
    const side_buttons = (
        <>
          <div className="flex flex-wrap items-center justify-center gap-4 md:flex-nowrap md:justify-end">
            {isCreate && <Global_add_new_button text={'New'} link={main_url + add_expenses_path} />}
              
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
        <div className={` ${mobile_view ? '' : 'rounded-md bg-white p-4 px-6 py-6 shadow-cardbox  dark:border-[#191e3a] dark:bg-black'} `}>
            <Expense_page_header svg={<InvoiceSvg />} heading={heading_component} buttons={side_buttons} />
        </div>
    );
};

export default All_expenses_header;
