import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_expense_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Resource_not_found from '../../global/msg_components/Resource_not_found';
import Side_single_entity_view_back_button from '../../global/Button_components/Side_single_entity_view_back_button';
import { expenses_path } from '@/books-utilities/links/ALL_links';
import Journal_entry_template_for_single_entity from '../../global/journal_templates/for_single_entity/Journal_entry_template_for_single_entity';
import Single_expense_template from './Single_expense_template';
import Single_expense_dropdown_one from './header_buttons/dropdowns/Single_expense_dropdown_one';
import PrintPdfDropdownExpense from './DownloadorPrint/PrintPdfDropdownExpense';
import PDFWrapper from '../../global/print-pdf/PDFWrapper';
import Edit_expense_btn from './Edit_expense_btn';
import Image from 'next/image';

const Main_single_expense_view = async ({ params }) => {
    let expense_id = params['expense-id'];

    let expense = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_expense_api_path}${expense_id ? `/${expense_id}` : ''}`);
        expense = data?.payload?.expense;
    } catch (error) {
        console.log(error.message);
    }

    if (!expense) {
        return (
            <>
                <Resource_not_found />
            </>
        );
    }
    return (
        <>
            {/* <div className="sticky top-0 z-10 m-2 mt-8 px-2"> */}

            <div className=" m-2 mt-10 px-2">
                <div className="flex w-full items-center justify-between  p-2">
                    <h2 className="text-[18px] font-[700] dark:text-dark-light">Expense Details</h2>

                    <div>
                        <Side_single_entity_view_back_button path={expenses_path} />
                    </div>
                </div>

                <div className=" mt-3 flex items-center gap-3">
                    <Edit_expense_btn id={expense?.id} />

                    <PrintPdfDropdownExpense expenseinfo={expense} />
                    <Single_expense_dropdown_one expense={expense} />
                </div>

                {/* head */}
            </div>

            <div className=" p-2 px-4">
                <div className=" my-4  bg-white dark:bg-black">
                    <PDFWrapper pdfName="MyExpense.pdf">
                        <Single_expense_template expense={expense} />
                    </PDFWrapper>
                    <div className="mx-3">
                        <Journal_entry_template_for_single_entity transactions={expense?.journal_transactions} />
                    </div>
                </div>
            </div>
        </>
    );
};

export default Main_single_expense_view;
