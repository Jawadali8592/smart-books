'use client';
import React from 'react';
import DynamicLinkCover from '../../global/Link_component/DynamicLinkCover';
import { CompanySelectDropDownEdit } from '../../global/SVGS/AllSvgs';
import useExpenseModule from '@/store/module-hooks/ExpenseAccess';

const Edit_expense_btn = ({ id }) => {
    var isEdit = useExpenseModule('edit_expense');

    return (
        <div>
            {isEdit && (
                <DynamicLinkCover
                    className="m-1 mx-1 flex cursor-pointer justify-start rounded-md border p-2 dark:text-dark-light px-3 hover:border-primary hover:text-primary focus:border-primary focus:text-primary"
                    link={`${id}/edit`}
                >
                    <i className="mr-2">{CompanySelectDropDownEdit}</i>

                    <p className="font-helvatica text-[14px] ">Edit</p>
                </DynamicLinkCover>
            )}
        </div>
    );
};

export default Edit_expense_btn;
