import Main_addnew_expense from '@/books-utilities/components/expenses/add_new/Main_addnew_expense';
import Side_single_entity_view_back_button from '@/books-utilities/components/global/Button_components/Side_single_entity_view_back_button';
import FullPageModal from '@/books-utilities/components/global/global_modals/page_modals/FullPageModal';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import { expenses_path } from '@/books-utilities/links/ALL_links';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { get_expense_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import React from 'react';

const page = async ({ params }) => {
    let expense_id = params['expense-id'];
     const refresh = await revalidate();

    let expense = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_expense_api_path}${expense_id ? `/${expense_id}` : ''}`);
        expense = data?.payload?.expense;
        // console.log(expense)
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
    // console.log(expense)
 const pageHeaderForCreateExpense = (
        <>
            <div className="flex items-center gap-2">
                <svg height="24" width="25" fill="none" viewBox="0 0 25 24" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M13.75 9.75C13.75 9.55109 13.671 9.36032 13.5303 9.21967C13.3897 9.07902 13.1989 9 13 9H7C6.80109 9 6.61032 9.07902 6.46967 9.21967C6.32902 9.36032 6.25 9.55109 6.25 9.75C6.25 9.94891 6.32902 10.1397 6.46967 10.2803C6.61032 10.421 6.80109 10.5 7 10.5H13C13.1989 10.5 13.3897 10.421 13.5303 10.2803C13.671 10.1397 13.75 9.94891 13.75 9.75ZM12.75 12.75C12.75 12.5511 12.671 12.3603 12.5303 12.2197C12.3897 12.079 12.1989 12 12 12H7C6.80109 12 6.61032 12.079 6.46967 12.2197C6.32902 12.3603 6.25 12.5511 6.25 12.75C6.25 12.9489 6.32902 13.1397 6.46967 13.2803C6.61032 13.421 6.80109 13.5 7 13.5H12C12.1989 13.5 12.3897 13.421 12.5303 13.2803C12.671 13.1397 12.75 12.9489 12.75 12.75ZM13 15C13.1989 15 13.3897 15.079 13.5303 15.2197C13.671 15.3603 13.75 15.5511 13.75 15.75C13.75 15.9489 13.671 16.1397 13.5303 16.2803C13.3897 16.421 13.1989 16.5 13 16.5H7C6.80109 16.5 6.61032 16.421 6.46967 16.2803C6.32902 16.1397 6.25 15.9489 6.25 15.75C6.25 15.5511 6.32902 15.3603 6.46967 15.2197C6.61032 15.079 6.80109 15 7 15H13Z"
                        fill="#888EA8"
                    />
                    <path
                        d="M6.25 21.7501H19.25C19.9793 21.7501 20.6788 21.4604 21.1945 20.9447C21.7103 20.4289 22 19.7295 22 19.0001V13.5001C22 13.3012 21.921 13.1104 21.7803 12.9698C21.6397 12.8291 21.4489 12.7501 21.25 12.7501H18V4.94312C18 3.52012 16.391 2.69212 15.233 3.51912L15.058 3.64412C14.6748 3.91615 14.2163 4.06195 13.7464 4.06123C13.2764 4.06051 12.8184 3.91331 12.436 3.64012C11.7976 3.18579 11.0335 2.94165 10.25 2.94165C9.46645 2.94165 8.70238 3.18579 8.064 3.64012C7.68162 3.91331 7.22359 4.06051 6.75364 4.06123C6.28369 4.06195 5.82521 3.91615 5.442 3.64412L5.267 3.51912C4.109 2.69212 2.5 3.51912 2.5 4.94312V18.0001C2.5 18.9947 2.89509 19.9485 3.59835 20.6518C4.30161 21.355 5.25544 21.7501 6.25 21.7501ZM8.936 4.86012C9.31995 4.58756 9.77915 4.44115 10.25 4.44115C10.7209 4.44115 11.1801 4.58756 11.564 4.86012C12.2007 5.31524 12.9636 5.56033 13.7462 5.56123C14.5288 5.56213 15.2923 5.31878 15.93 4.86512L16.105 4.74012C16.1423 4.71353 16.1863 4.69772 16.232 4.69442C16.2777 4.69112 16.3235 4.70046 16.3643 4.72142C16.4051 4.74237 16.4393 4.77414 16.4632 4.81324C16.4872 4.85234 16.4999 4.89727 16.5 4.94312V19.0001C16.5 19.4501 16.608 19.8751 16.8 20.2501H6.25C5.65326 20.2501 5.08097 20.0131 4.65901 19.5911C4.23705 19.1692 4 18.5969 4 18.0001V4.94312C4.00012 4.89727 4.01284 4.85234 4.03678 4.81324C4.06072 4.77414 4.09495 4.74237 4.13573 4.72142C4.1765 4.70046 4.22226 4.69112 4.26798 4.69442C4.31371 4.69772 4.35765 4.71353 4.395 4.74012L4.57 4.86512C5.20775 5.31878 5.97116 5.56213 6.7538 5.56123C7.53644 5.56033 8.29929 5.31524 8.936 4.86012ZM18 19.0001V14.2501H20.5V19.0001C20.5 19.3316 20.3683 19.6496 20.1339 19.884C19.8995 20.1184 19.5815 20.2501 19.25 20.2501C18.9185 20.2501 18.6005 20.1184 18.3661 19.884C18.1317 19.6496 18 19.3316 18 19.0001Z"
                        fill="#888EA8"
                        fillRule="evenodd"
                    />
                </svg>

                <h2 className="text-[18px] font-semibold">Edit Expense</h2>
            </div>

            <div className="flex items-center gap-3  ">
                <Side_single_entity_view_back_button path={expenses_path} />
            </div>
        </>
    );

    return (
        <div>

     <FullPageModal navbar={pageHeaderForCreateExpense}>


            <Main_addnew_expense expense_to_edit_ssr={expense} edit={true} />
     </FullPageModal>
        </div>
    );
};

export default page;
