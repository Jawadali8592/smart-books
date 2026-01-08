'use client';
import React, { useEffect, useState } from 'react';
import BarsDropDown from './BarsDropDown';
import CashBagEuro from './svg/CashBagEuro';
import ExportSvg from './svg/ExportSvg';
import NewAccountSvg from './svg/NewAccountSvg';
import ChartOfAccounts_Rows from './accounts_rows/ChartOfAccounts_Rows';
import TotalComponent from './TotalComponent';
import IconCaretDown from '@/components/icon/icon-caret-down';
import AnimateHeight from 'react-animate-height';
import Bluebtn from '../global/Bluebtn';
import { useForm } from 'react-hook-form';
import Global_date_input from '@/components/global/Global_date_input';
import { useMutation } from '@tanstack/react-query';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { create_opening_balance_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import custom_router_hook from '@/books-utilities/context/custom_router';
import { opening_balance_detail_page_path } from '@/books-utilities/links/ALL_links';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { dateinfo } from '../global/SVGS/AllSvgs';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import AssetsSvg from './svg/AssetsSvg';
import EquitySvg from './svg/EquitySvg';
import IncomeSvg from './svg/IncomeSvg';
import ExpenseSvg from './svg/ExpenseSvg';
import BankSvg from './svg/BankSvg';

export default function DataEntryComponent({ chartofaccounts }) {
    function groupByMainAccount(data) {
        const groupedData = [];
        const mainAccountMap = new Map();

        data.forEach((item) => {
            const mainAccountId = item.main_account.id;

            // Check if this main_account.id already exists in the map
            if (!mainAccountMap.has(mainAccountId)) {
                // If not, add it to the map and initialize its structure
                const mainAccountGroup = {
                    id: mainAccountId,
                    name: item.main_account.name,
                    createdAt: item.main_account.createdAt,
                    updatedAt: item.main_account.updatedAt,
                    chartOfAccounts: [],
                };
                mainAccountMap.set(mainAccountId, mainAccountGroup);
                groupedData.push(mainAccountGroup);
            }

            // Add the current item to the chartOfAccounts of the appropriate group
            mainAccountMap.get(mainAccountId).chartOfAccounts.push(item);
        });

        return groupedData;
    }

    const router = useRouter();
    const { main_url } = main_url_hook();
    const { start_routing } = custom_router_hook();
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

    const groupedAccounts = groupByMainAccount(chartofaccounts);

    const [active2, setActive2] = useState('');
    const togglePara2 = (value) => {
        setActive2((oldValue) => {
            return oldValue === value ? '' : value;
        });
    };

    const [accountArray, setAccountArray] = useState([]);

    const handleAmountChange = (index, amount) => {
        // const newRows = [...rows];
        // newRows[index].amount = amount;
        // setRows(newRows);
        // calculateTotal();
    };
    const handle_type_Change = (index, data) => {
        // const newRows = [...rows];
        // newRows[index].debit_or_credit = data;
        // if (data == 'credit') {
        //     newRows[index].is_credit = true;
        // } else if (data == 'debit') {
        //     newRows[index].is_credit = false;
        // }
        // setRows(newRows);
        // calculateTotal();
    };

    const handleUpdateArray = (account, is_credit, amount) => {
        setAccountArray((prevArray) => {
            const existingIndex = prevArray.findIndex((item) => item.account_id === account.id);

            if (existingIndex !== -1) {
                // Update existing object
                const updatedArray = [...prevArray];
                updatedArray[existingIndex] = { account_id: account.id, account_name: account.account_name, is_credit, amount };
                return updatedArray;
            } else {
                // Add new object
                return [...prevArray, { account_id: account.id, account_name: account.account_name, is_credit, amount }];
            }
        });
    };

    const [OpeningBalanceAdjustments, setOpeningBalanceAdjustments] = useState({
        amount: 0,
        is_credit: false,
    });
    const [total_credit, setTotal_credit] = useState(0);
    const [total_debit, setTotal_debit] = useState(0);

    // Step 2: Use `useEffect` to apply changes to `OpeningBalanceAdjustments` when `accountArray` changes
    useEffect(() => {
        let total_credit = 0;
        let total_debit = 0;

        // Calculate total credits and debits
        accountArray.forEach((record) => {
            if (record.is_credit) {
                total_credit += record.amount;
            } else {
                total_debit += record.amount;
            }
        });

        let difference = 0;
        let adjustments = {};

        // Step 3: Check the condition and update `OpeningBalanceAdjustments`
        if (total_credit > total_debit) {
            difference = total_credit - total_debit;
            adjustments = {
                amount: difference,
                is_credit: false, // Debit adjustment
            };
        } else if (total_credit < total_debit) {
            difference = total_debit - total_credit;
            adjustments = {
                amount: difference,
                is_credit: true, // Credit adjustment
            };
        }

        // Set the new OpeningBalanceAdjustments
        setOpeningBalanceAdjustments(adjustments);
        setTotal_credit(total_credit);
        setTotal_debit(total_debit);
    }, [accountArray]); // This hook runs whenever `accountArray` is updated

    const total_data = {
        OpeningBalanceAdjustments,
        total_credit,
        total_debit,
    };

    // upload
    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            await revalidate();
            const path = `${main_url}${opening_balance_detail_page_path}`;
            start_routing(path, 'push');
            router.refresh();
        },
    });

    const onSubmit = async (data) => {
        data.accounts = accountArray;
        data.OpeningBalanceAdjustments = OpeningBalanceAdjustments;

        mutation.mutate({
            url: `${process.env.BACKEND_URL}${create_opening_balance_api_path}`,
            payload: data,
        });
    };

    const default_date = () => {
        return new Date().toISOString().substr(0, 10);
    };

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <div className="">
                        <div className="rounded-md bg-white p-3 shadow-md dark:bg-black dark:text-dark-light md:gap-4 md:p-5 lg:p-8 xl:p-10">
                            <div className="max-w-[450px]">
                                <div className="flex items-center gap-[14px]">
                                    <label className="text-[14px] font-[600]" htmlFor="date">
                                        Migration Date
                                    </label>

                                    <Global_date_input errors={errors} name={'date'} defaultValue={default_date()} register={register} validation={true} type={'date'} />

                                    <Tippy content="The date on which you generated the Trial Balance report in your previous accounting software while migrating to SmartBooks Books.">
                                        <button type="button" className="">
                                            {dateinfo}
                                        </button>
                                    </Tippy>
                                </div>
                            </div>
                            <div className="mt-5 grid grid-cols-1 gap-3">
                                {groupedAccounts?.map((obj, index) => {
                                    return (
                                        <>
                                            <div className="rounded border  bg-dark-light dark:border-[#1b2e4b]">
                                                <button
                                                    type="button"
                                                    className={`flex w-full items-center p-4  dark:bg-[#1b2e4b] ${active2 === index ? '!text-primary' : ''}`}
                                                    onClick={() => togglePara2(index)}
                                                >
                                                    {index === 0 ? (
                                                        <AssetsSvg />
                                                    ) : index === 1 ? (
                                                        <CashBagEuro />
                                                    ) : index === 3 ? (
                                                        <AssetsSvg />
                                                    ) : index === 7 ? (
                                                        <EquitySvg />
                                                    ) : index === 8 ? (
                                                        <IncomeSvg />
                                                    ) : index === 9 ? (
                                                        <ExpenseSvg />
                                                    ) : index === 11 ? (
                                                        <ExpenseSvg />
                                                    ) : index === 13 ? (
                                                        <BankSvg />
                                                    ) : (
                                                        <CashBagEuro />
                                                    )}

                                                    <p className="px-2 capitalize"> {obj.name || ''}</p>

                                                    <div className={`ltr:ml-auto rtl:mr-auto ${active2 === index ? 'rotate-180' : ''}`}>
                                                        <IconCaretDown className="h-6 w-6" />
                                                    </div>
                                                </button>
                                                <div>
                                                    <AnimateHeight duration={300} height={active2 === index ? 'auto' : 0}>
                                                        <div className="space-y-2 bg-white p-4 text-[13px] dark:border-[#1b2e4b] dark:bg-black">
                                                            <div className="mt-2 overflow-x-auto overflow-y-hidden p-1 md:p-2 lg:p-4">
                                                                <div className=" grid min-w-[750px] max-w-[800px] grid-cols-4 gap-4">
                                                                    <h3 className="text-[14px] font-[600]">Accounts</h3>
                                                                    <h3 className="text-[14px] font-[600]">Available Balance</h3>
                                                                    <h3 className="text-[14px] font-[600]">Debit (PKR)</h3>
                                                                    <h3 className="text-[14px] font-[600]">Credit (PKR)</h3>
                                                                </div>
                                                                {obj?.chartOfAccounts?.map((item, index) => {
                                                                    return (
                                                                        <>
                                                                            <ChartOfAccounts_Rows
                                                                                obj={item}
                                                                                i={index}
                                                                                onAmountChange={(amount) => handleAmountChange(index, amount)}
                                                                                ontypeChange={(data) => handle_type_Change(index, data)}
                                                                                onUpdateArray={handleUpdateArray}
                                                                            />
                                                                        </>
                                                                    );
                                                                })}
                                                                {/* <button type="button" className="mt-5 flex items-center gap-2 text-primary md:mt-8">
                                                                    <NewAccountSvg />
                                                                    <p>New account</p>
                                                                </button> */}
                                                            </div>
                                                        </div>
                                                    </AnimateHeight>
                                                </div>
                                            </div>
                                        </>
                                    );
                                })}
                            </div>
                        </div>
                        <div className="mb-6 mt-5">
                            <TotalComponent total_data={total_data} />
                        </div>
                    </div>

                    {/* sticky bottom buttons */}
                    <div className="sticky bottom-0 flex w-full justify-end border-t bg-white p-4 dark:border-t-dark dark:bg-black">
                        <div className="flex w-full justify-between  md:w-[900px] ">
                            <div></div>

                            <Bluebtn className={'btn btn-primary'} text={'Continue'} type={'submit'} loading={mutation.isPending} disabled={mutation.isPending} />
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
}
