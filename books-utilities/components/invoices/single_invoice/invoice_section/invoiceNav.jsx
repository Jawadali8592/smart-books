'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Tab } from '@headlessui/react';
import { Fragment } from 'react';
import DynamicLinkCover from '@/books-utilities/components/global/Link_component/DynamicLinkCover';
import print_report_hook from '@/books-utilities/context/print_report_states';
import Delete_invoice from './child_components/Delete_invoice';
import Schedule_invoice from './child_components/ScheduleInvoice/Schedule_invoice';
import Dropdown from '@/components/dropdown';
import { useSelector } from 'react-redux';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconSend from '@/components/icon/icon-send';
import IconEdit from '@/components/icon/icon-edit';
import PdfSvg from './svg/PdfSvg';
import IconShare from '@/components/icon/icon-share';
import ActivateReminderOfSingleInvoice from './child_components/reminder/ActivateReminderOfSingleInvoice';
import StopReminderOfInvoice from './child_components/reminder/StopReminderOfInvoice';
import { useMutation } from '@tanstack/react-query';
import { generate_payment_url } from '@/books-utilities/utils/paths/Backend_paths';
import axios from 'axios';
import { toast } from 'sonner';
import Link from 'next/link';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import useInvoiceModule from '@/store/module-hooks/InvoiceAccess';
import { useRouter } from 'next/navigation';
import VoidInvoice from './child_components/void/VoidInvoice';
import UndoVoidInvoice from './child_components/void/UndoVoidInvoice';
import GeneratePaymentLinkOfInvoice from './child_components/onlinePayments/GeneratePaymentLinkOfInvoice';
import download_pdf_hook from '@/books-utilities/context/downloadPdfHook';

export default function InvoiceNav({ invoice, setTabs, tabs }) {
    const router = useRouter();
    let draftStatus = invoice?.draft;
    let voidStatus = invoice?.is_void;
    let reminderStatus = invoice?.reminder_status;
    let paidStatus = invoice?.status == 'paid';
    const isDelete = useInvoiceModule('delete_invoice');
    const isEdit = useInvoiceModule('edit_invoice');
    const isSendInvoice = useInvoiceModule('send_invoice');

    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    const [isDropdownOpen, setIsDropdownOpen] = useState(false); // Download dropdown
    const [selectedButton, setSelectedButton] = useState(null);
    const [isMoreOptionsOpen, setIsMoreOptionsOpen] = useState(false); // More options dropdown
    const [isSendOpen, setIsSendOpen] = useState(false); // Send dropdown
    const dropdownRef = useRef(null);
    const moreOptionsRef = useRef(null);
    const sendRef = useRef(null);
    const { current_print_report, set_current_print_report } = print_report_hook();
    const { download_pdf_state, set_download_pdf_state } = download_pdf_hook();
    // Close dropdowns when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
            if (moreOptionsRef.current && !moreOptionsRef.current.contains(event.target)) {
                setIsMoreOptionsOpen(false);
            }
            // if (sendRef.current && !sendRef.current.contains(event.target)) {
            //     setIsSendOpen(false);
            // }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
    const handleButtonClick = (button) => {
        setSelectedButton(button); // Update selected button state
    };

    // Function to handle clicking an option (closes the respective dropdown)
    const handleDropdownClick = () => {
        setIsDropdownOpen(false);
        setIsMoreOptionsOpen(false);
        setIsSendOpen(false);
    };

    const printInvoicefn = () => {
        set_current_print_report(!current_print_report);
        handleDropdownClick();
    };
    const downloadInvoicefn = () => {
        set_download_pdf_state(!download_pdf_state);
        handleDropdownClick();
    };

    const switchPaymentTab = async () => {
        if (tabs != 'payments') {
            // await await revalidate();
            router.refresh();
            setTabs('payments');
        }
    };


    return (
        <div className="rounded-md bg-white p-2 shadow-sm dark:bg-black md:p-4  ">
            <div className="flex flex-wrap items-center gap-2 ">
                <button
                    onClick={() => setTabs('invoice')}
                    className={`${
                        tabs === 'invoice' ? 'rounded-[6px] bg-primary text-white !outline-none' : ''
                    } -mb-[1px] flex items-center  border-r p-3.5 py-2 before:inline-block hover:bg-primary hover:text-white`}
                >
                    <svg height="19" width="19" fill="none" viewBox="0 0 19 19" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_5794_25518)">
                            <path
                                d="M17.283 13.214V11.1283C17.283 10.7947 17.1585 10.4732 16.934 10.2265C16.7094 9.97982 16.4009 9.82578 16.0689 9.79449C15.7368 9.76319 15.4049 9.85689 15.1383 10.0573C14.8716 10.2576 14.6893 10.5503 14.6269 10.878L14.1651 10.4724C13.9057 10.2454 13.5727 10.1203 13.228 10.1203C12.8832 10.1203 12.5503 10.2454 12.2908 10.4724L8.63458 13.6882C8.5536 13.7609 8.50399 13.8622 8.4962 13.9708C8.4884 14.0793 8.52303 14.1866 8.59279 14.2702C8.66254 14.3537 8.76199 14.4069 8.87019 14.4186C8.9784 14.4303 9.08691 14.3995 9.17289 14.3328V17.3287C9.17319 17.6494 9.3007 17.9568 9.52744 18.1835C9.75418 18.4103 10.0616 18.5378 10.3823 18.5381H16.0742C16.3948 18.5378 16.7022 18.4102 16.9288 18.1835C17.1555 17.9567 17.2829 17.6493 17.283 17.3287V14.3328C17.3688 14.4012 17.4779 14.4333 17.587 14.4223C17.6961 14.4113 17.7966 14.3581 17.867 14.274C17.9374 14.1899 17.9722 14.0817 17.9639 13.9723C17.9555 13.863 17.9048 13.7612 17.8225 13.6888L17.283 13.214ZM15.4448 11.1283C15.4425 11.0616 15.4537 10.9952 15.4777 10.9329C15.5017 10.8706 15.5379 10.8139 15.5843 10.7659C15.6306 10.7179 15.6862 10.6798 15.7476 10.6538C15.809 10.6277 15.875 10.6143 15.9417 10.6143C16.0084 10.6143 16.0745 10.6277 16.1359 10.6538C16.1973 10.6798 16.2528 10.7179 16.2992 10.7659C16.3456 10.8139 16.3818 10.8706 16.4058 10.9329C16.4298 10.9952 16.441 11.0616 16.4387 11.1283V12.4721L15.4448 11.598V11.1283ZM13.9682 17.6932H12.562V16.7099C12.5621 16.5444 12.6279 16.3857 12.745 16.2686C12.8621 16.1516 13.0208 16.0857 13.1863 16.0856H13.3466C13.5122 16.0857 13.6709 16.1516 13.788 16.2686C13.905 16.3857 13.9709 16.5444 13.971 16.7099L13.9682 17.6932ZM16.3307 17.5858C16.2968 17.6199 16.2565 17.647 16.2121 17.6654C16.1677 17.6839 16.1201 17.6933 16.072 17.6932H14.812V16.7099C14.8115 16.3207 14.6567 15.9476 14.3815 15.6723C14.1062 15.3971 13.7331 15.2423 13.3438 15.2418H13.1835C12.7943 15.2423 12.4211 15.3971 12.1459 15.6723C11.8707 15.9476 11.7158 16.3207 11.7154 16.7099V17.6921H10.3806C10.2837 17.6919 10.1907 17.6534 10.1222 17.5848C10.0537 17.5163 10.0151 17.4234 10.015 17.3265V13.5971L12.8471 11.1063C12.9524 11.0142 13.0875 10.9633 13.2274 10.9633C13.3673 10.9633 13.5024 11.0142 13.6076 11.1063L16.4393 13.596V17.3287C16.4392 17.4251 16.401 17.5175 16.333 17.5858H16.3307Z"
                                fill="currentColor"
                            />
                            <path
                                d="M13.2267 11.9849C12.9798 11.9849 12.7385 12.0581 12.5332 12.1953C12.3279 12.3324 12.1679 12.5274 12.0735 12.7555C11.979 12.9836 11.9543 13.2346 12.0025 13.4768C12.0507 13.7189 12.1697 13.9413 12.3443 14.1159C12.5189 14.2904 12.7414 14.4092 12.9835 14.4573C13.2257 14.5054 13.4767 14.4806 13.7048 14.3861C13.9328 14.2915 14.1277 14.1314 14.2648 13.9261C14.4019 13.7208 14.475 13.4794 14.4749 13.2325C14.4744 12.9016 14.3428 12.5845 14.1088 12.3506C13.8748 12.1167 13.5576 11.9852 13.2267 11.9849ZM13.2267 13.6369C13.1467 13.6369 13.0685 13.6132 13.002 13.5688C12.9355 13.5243 12.8837 13.4612 12.8531 13.3873C12.8224 13.3134 12.8144 13.232 12.83 13.1536C12.8456 13.0751 12.8842 13.0031 12.9407 12.9465C12.9973 12.8899 13.0693 12.8514 13.1478 12.8358C13.2263 12.8202 13.3076 12.8282 13.3815 12.8588C13.4554 12.8894 13.5185 12.9413 13.563 13.0078C13.6074 13.0743 13.6311 13.1525 13.6311 13.2325C13.6307 13.3395 13.5879 13.442 13.5121 13.5176C13.4363 13.5931 13.3337 13.6357 13.2267 13.6358V13.6369Z"
                                fill="currentColor"
                            />
                            <path
                                d="M13.045 6.38574C13.045 6.27385 13.0006 6.16655 12.9215 6.08743C12.8423 6.00831 12.735 5.96387 12.6232 5.96387H3.92578C3.81389 5.96387 3.70659 6.00831 3.62747 6.08743C3.54835 6.16655 3.50391 6.27385 3.50391 6.38574C3.50391 6.49763 3.54835 6.60494 3.62747 6.68405C3.70659 6.76317 3.81389 6.80762 3.92578 6.80762H12.6237C12.7355 6.80747 12.8427 6.76295 12.9217 6.68385C13.0007 6.60475 13.045 6.49753 13.045 6.38574Z"
                                fill="currentColor"
                            />
                            <path
                                d="M10.2944 9.09766C10.2944 8.98577 10.25 8.87846 10.1708 8.79935C10.0917 8.72023 9.98442 8.67578 9.87253 8.67578H3.92578C3.81389 8.67578 3.70659 8.72023 3.62747 8.79935C3.54835 8.87846 3.50391 8.98577 3.50391 9.09766C3.50391 9.20954 3.54835 9.31685 3.62747 9.39597C3.70659 9.47508 3.81389 9.51953 3.92578 9.51953H9.87253C9.98442 9.51953 10.0917 9.47508 10.1708 9.39597C10.25 9.31685 10.2944 9.20954 10.2944 9.09766Z"
                                fill="currentColor"
                            />
                            <path
                                d="M3.92578 11.3887C3.81389 11.3887 3.70659 11.4331 3.62747 11.5122C3.54835 11.5914 3.50391 11.6987 3.50391 11.8105C3.50391 11.9224 3.54835 12.0297 3.62747 12.1089C3.70659 12.188 3.81389 12.2324 3.92578 12.2324H6.89916C7.01104 12.2324 7.11835 12.188 7.19747 12.1089C7.27658 12.0297 7.32103 11.9224 7.32103 11.8105C7.32103 11.6987 7.27658 11.5914 7.19747 11.5122C7.11835 11.4331 7.01104 11.3887 6.89916 11.3887H3.92578Z"
                                fill="currentColor"
                            />
                            <path
                                d="M6.60696 18.5368C6.71885 18.5368 6.82615 18.4923 6.90527 18.4132C6.98439 18.3341 7.02884 18.2268 7.02884 18.1149C7.02884 18.003 6.98439 17.8957 6.90527 17.8166C6.82615 17.7375 6.71885 17.693 6.60696 17.693H1.52759C1.41231 17.6929 1.3018 17.647 1.22029 17.5655C1.13878 17.484 1.09292 17.3735 1.09277 17.2582V2.82841C1.09314 2.75376 1.11254 2.68042 1.14916 2.61536C1.18578 2.5503 1.23839 2.49565 1.30202 2.4566L2.4889 1.73491C2.56272 1.68988 2.6483 1.66791 2.73469 1.67182C2.82107 1.67572 2.90432 1.70533 2.97377 1.75685L3.76352 2.34016C3.9693 2.49352 4.21668 2.58097 4.47312 2.59101C4.72955 2.60105 4.98301 2.53321 5.20015 2.39641L6.2689 1.73098C6.34057 1.68608 6.4238 1.66312 6.50835 1.66492C6.5929 1.66672 6.67508 1.6932 6.74477 1.7411L7.66109 2.36604C7.87157 2.51091 8.12078 2.58909 8.3763 2.59039C8.63182 2.5917 8.88182 2.51607 9.09377 2.37335L10.0455 1.73604C10.1157 1.6889 10.1982 1.6633 10.2827 1.6624C10.3673 1.66151 10.4502 1.68534 10.5214 1.73098L11.5541 2.38966C11.7695 2.5283 12.0216 2.59861 12.2776 2.59138C12.5336 2.58415 12.7814 2.49972 12.9885 2.34916L13.7901 1.77148C13.8629 1.71901 13.9501 1.69032 14.0398 1.68931C14.1295 1.6883 14.2173 1.71504 14.2913 1.76585L15.2678 2.44085C15.326 2.48075 15.3735 2.53423 15.4064 2.59667C15.4392 2.65911 15.4563 2.72862 15.4562 2.79916V7.34923C15.4562 7.46112 15.5007 7.56842 15.5798 7.64754C15.6589 7.72665 15.7662 7.7711 15.8781 7.7711C15.99 7.7711 16.0973 7.72665 16.1764 7.64754C16.2555 7.56842 16.3 7.46112 16.3 7.34923V2.79691C16.2998 2.58952 16.2492 2.38528 16.1525 2.20183C16.0557 2.01837 15.9158 1.86121 15.7448 1.74391L14.77 1.07229C14.5526 0.923032 14.2945 0.844454 14.0309 0.847273C13.7672 0.850092 13.5109 0.93417 13.2968 1.08804L12.4952 1.6646C12.4248 1.71574 12.3405 1.74444 12.2535 1.74695C12.1665 1.74946 12.0808 1.72566 12.0075 1.67866L10.9748 1.02054C10.7653 0.887141 10.5216 0.817597 10.2732 0.820394C10.0249 0.82319 9.7828 0.898207 9.5764 1.03629L8.62465 1.6736C8.55253 1.72226 8.46752 1.74825 8.38052 1.74825C8.29353 1.74825 8.20852 1.72226 8.1364 1.6736L7.21952 1.04416C7.01422 0.903987 6.77251 0.826674 6.52396 0.821679C6.27541 0.816684 6.0308 0.884224 5.82002 1.01604L4.75352 1.68035C4.6797 1.72675 4.59357 1.74975 4.50644 1.74633C4.41931 1.74292 4.33525 1.71325 4.26527 1.66123L3.4744 1.07791C3.27033 0.926769 3.02573 0.840113 2.77202 0.829087C2.51832 0.818061 2.26712 0.883169 2.05071 1.01604L0.863836 1.73548C0.676629 1.85007 0.521856 2.01066 0.414242 2.20196C0.306627 2.39326 0.249751 2.60892 0.249023 2.82841V17.2582C0.249321 17.5972 0.384122 17.9223 0.623835 18.162C0.863547 18.4017 1.18858 18.5365 1.52759 18.5368H6.60696Z"
                                fill="currentColor"
                            />
                        </g>
                        <defs>
                            <clipPath id="clip0_5794_25518">
                                <rect height="18" width="18" fill="currentColor" transform="translate(0.107422 0.678711)" />
                            </clipPath>
                        </defs>
                    </svg>
                </button>

                {isEdit && (
                    <>
                        {!voidStatus && (
                            <>
                                <DynamicLinkCover link={`${invoice?.id}/edit`}>
                                    <button
                                        onClick={() => handleButtonClick('edit')}
                                        className={`${
                                            selectedButton === 'edit' ? 'rounded-[6px] bg-primary  text-white !outline-none' : ''
                                        } -mb-[1px] flex items-center gap-2 hover:rounded-[6px] border-r py-2 pr-3 before:inline-block hover:bg-primary hover:text-white`}
                                    >
                                        <IconEdit />
                                        Edit
                                    </button>
                                </DynamicLinkCover>
                            </>
                        )}
                    </>
                )}

                {/* reminder ///////////////////////////////////////////////////////////////////////////////////////////////*/}
                <>
                    {!draftStatus && !paidStatus && !voidStatus ? (
                        <>
                            <div className="dropdown">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                    btnClassName={`${
                                        selectedButton === 'reminder' ? 'rounded-[6px] bg-primary text-white !outline-none' : ''
                                    } -mb-[1px] flex items-center gap-2 hover:rounded-[6px] border-r py-2 pr-2 before:inline-block hover:bg-primary hover:text-white`}
                                    button={
                                        <>
                                            {' '}
                                            <svg height="21" width="21" fill="none" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M19.3164 15.4175L18.0664 14.7925V13.3037C18.0649 12.4183 17.7504 11.562 17.1786 10.8861C16.6067 10.2101 15.8143 9.75814 14.9414 9.60996V8.30371H13.6914V9.60996C12.8185 9.75814 12.0261 10.2101 11.4543 10.8861C10.8824 11.562 10.5679 12.4183 10.5664 13.3037V14.7925L9.31641 15.4175V18.3037H13.0664V19.5537H15.5664V18.3037H19.3164V15.4175ZM18.0664 17.0537H10.5664V16.19L11.8164 15.565V13.3037C11.8164 12.6407 12.0798 12.0048 12.5486 11.5359C13.0175 11.0671 13.6534 10.8037 14.3164 10.8037C14.9794 10.8037 15.6153 11.0671 16.0842 11.5359C16.553 12.0048 16.8164 12.6407 16.8164 13.3037V15.565L18.0664 16.19V17.0537Z"
                                                    fill="currentColor"
                                                />
                                                <path
                                                    d="M18.0664 4.55371C18.0664 4.22219 17.9347 3.90425 17.7003 3.66983C17.4659 3.43541 17.1479 3.30371 16.8164 3.30371H14.3164V2.05371H13.0664V3.30371H8.06641V2.05371H6.81641V3.30371H4.31641C3.98489 3.30371 3.66694 3.43541 3.43252 3.66983C3.1981 3.90425 3.06641 4.22219 3.06641 4.55371V17.0537C3.06641 17.3852 3.1981 17.7032 3.43252 17.9376C3.66694 18.172 3.98489 18.3037 4.31641 18.3037H6.81641V17.0537H4.31641V4.55371H6.81641V5.80371H8.06641V4.55371H13.0664V5.80371H14.3164V4.55371H16.8164V8.30371H18.0664V4.55371Z"
                                                    fill="currentColor"
                                                />
                                            </svg>
                                            Reminder
                                            <IconCaretDown />
                                        </>
                                    }
                                >
                                    <ul className="!w-[200px]">
                                        <li className="px-2">
                                            {!reminderStatus ? (
                                                <>
                                                    <ActivateReminderOfSingleInvoice invoice={invoice} />
                                                </>
                                            ) : null}
                                        </li>
                                        <li className="px-2">{reminderStatus ? <StopReminderOfInvoice invoice={invoice} /> : null}</li>
                                    </ul>
                                </Dropdown>
                            </div>
                        </>
                    ) : null}
                </>
                {/* reminder /////////////////////////////////////////////////////////////////////////////////////////////// */}

                {/* payment tab */}
                {!voidStatus && (
                    <>
                        <button
                            onClick={() => switchPaymentTab()}
                            className={`${
                                tabs === 'payments' ? 'rounded-[6px] bg-primary text-white !outline-none' : ''
                            } -mb-[1px] flex items-center gap-2 hover:rounded-[6px] border-r py-2 pr-3 before:inline-block hover:bg-primary hover:text-white`}
                        >
                            <svg height="18" width="18" fill="none" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M9.25944 1.46094H9.45991C11.8539 1.46094 13.0523 1.46094 13.8836 2.04694C14.1215 2.21437 14.333 2.41411 14.5114 2.63808C15.1341 3.42089 15.1341 4.54736 15.1341 6.80178V8.67067C15.1341 10.8465 15.1341 11.9348 14.7897 12.8035C14.236 14.201 13.0655 15.3025 11.5807 15.8239C10.6576 16.1477 9.5025 16.1477 7.18934 16.1477C5.869 16.1477 5.20809 16.1477 4.68084 15.9627C3.83268 15.6645 3.16369 15.0352 2.84719 14.237C2.65039 13.7405 2.65039 13.1186 2.65039 11.8753V8.80432"
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="0.657947"
                                />
                                <path
                                    d="M15.1342 8.80432C15.1342 9.45345 14.8763 10.076 14.4173 10.535C13.9583 10.994 13.3358 11.2519 12.6866 11.2519C12.1976 11.2519 11.6211 11.1667 11.146 11.2937C10.9385 11.3495 10.7493 11.4589 10.5973 11.6108C10.4454 11.7628 10.336 11.952 10.2802 12.1595C10.1532 12.6346 10.2383 13.2111 10.2383 13.7002C10.2383 14.0216 10.175 14.3398 10.052 14.6368C9.92904 14.9337 9.74875 15.2036 9.52148 15.4308C9.2942 15.6581 9.02438 15.8384 8.72743 15.9614C8.43048 16.0844 8.11221 16.1477 7.7908 16.1477M3.38477 3.29678C3.74606 2.92521 4.70657 1.46094 5.22061 1.46094M5.22061 1.46094C5.73465 1.46094 6.69516 2.92521 7.05646 3.29678M5.22061 1.46094V7.33565"
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="0.657947"
                                />
                            </svg>
                            Payments
                        </button>
                    </>
                )}

                {/* payment tab */}

                <div ref={dropdownRef} className="relative">
                    <button
                        className={`${
                            selectedButton === 'download' ? 'rounded-[6px] bg-primary text-white !outline-none focus:outline-none' : ''
                        } flex items-center gap-2 hover:rounded-[6px] border-r py-2 pr-2 before:inline-block hover:bg-primary hover:text-white focus:outline-none`}
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)} // Toggle dropdown
                    >
                        {/* Download Icon */}
                        <PdfSvg />
                        Download
                        {/* Dropdown Arrow */}
                        <IconCaretDown />
                    </button>

                    {/* DROPDOWN MENU */}
                    {isDropdownOpen && (
                        <div className="absolute right-0 z-50 mt-2 w-[190px] translate-y-1 rounded-md border bg-white shadow-lg">
                            <ul className="mx-2 py-2">
                                <li
                                    className="flex cursor-pointer  items-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] hover:border hover:text-white hover:bg-primary"
                                    onClick={() => {
                                        downloadInvoicefn();
                                    }} // Close on click
                                >
                                    <svg height="14" width="14" fill="none" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M2.91699 2.9165H10.5003C10.9645 2.9165 11.4096 3.10088 11.7378 3.42907C12.066 3.75726 12.2503 4.20238 12.2503 4.6665V9.9165C12.2503 10.3806 12.066 10.8258 11.7378 11.1539C11.4096 11.4821 10.9645 11.6665 10.5003 11.6665H2.91699C2.45286 11.6665 2.00774 11.4821 1.67956 11.1539C1.35137 10.8258 1.16699 10.3806 1.16699 9.9165V4.6665C1.16699 4.20238 1.35137 3.75726 1.67956 3.42907C2.00774 3.10088 2.45286 2.9165 2.91699 2.9165ZM2.91699 3.49984C2.62533 3.49984 2.36866 3.599 2.17033 3.774L6.70866 6.70817L11.247 3.774C11.0487 3.599 10.792 3.49984 10.5003 3.49984H2.91699ZM6.70866 7.414L1.82616 4.2465C1.77949 4.37484 1.75033 4.52067 1.75033 4.6665V9.9165C1.75033 10.2259 1.87324 10.5227 2.09203 10.7415C2.31083 10.9603 2.60757 11.0832 2.91699 11.0832H10.5003C10.8097 11.0832 11.1065 10.9603 11.3253 10.7415C11.5441 10.5227 11.667 10.2259 11.667 9.9165V4.6665C11.667 4.52067 11.6378 4.37484 11.5912 4.2465L6.70866 7.414Z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                    PDF
                                </li>
                                <li
                                    className="mt-3 flex  cursor-pointer items-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] hover:border hover:text-white hover:bg-primary"
                                    onClick={() => {
                                        printInvoicefn();
                                    }} // Close on click
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path
                                            d="M10.6668 5.74381V3.74382H5.33343V5.74381H4.66677V3.07715H11.3334V5.74381H10.6668ZM11.7434 8.07715C11.9323 8.07715 12.0908 8.01315 12.2188 7.88515C12.3468 7.75715 12.4105 7.59893 12.4101 7.41048C12.4097 7.22204 12.3459 7.06359 12.2188 6.93515C12.0917 6.8067 11.9332 6.7427 11.7434 6.74315C11.5537 6.74359 11.3954 6.80759 11.2688 6.93515C11.1421 7.0627 11.0781 7.22115 11.0768 7.41048C11.0754 7.59981 11.1394 7.75804 11.2688 7.88515C11.3981 8.01226 11.5559 8.07626 11.7434 8.07715ZM10.6668 12.6665V9.64115H5.33343V12.6665H10.6668ZM11.3334 13.3331H4.66677V10.6665H2.38477V7.07715C2.38477 6.69937 2.51299 6.3827 2.76943 6.12715C3.02588 5.87159 3.3421 5.74359 3.7181 5.74315H12.2821C12.6599 5.74315 12.9765 5.87115 13.2321 6.12715C13.4877 6.38315 13.6154 6.69959 13.6154 7.07648V10.6665H11.3334V13.3331ZM12.9488 9.99981V7.07715C12.9488 6.88826 12.885 6.72981 12.7574 6.60181C12.6299 6.47381 12.4714 6.40981 12.2821 6.40981H3.7181C3.52921 6.40981 3.37099 6.47381 3.24343 6.60181C3.11588 6.72981 3.05188 6.88826 3.05143 7.07715V9.99981H4.66677V8.97448H11.3334V9.99981H12.9488Z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                    Print
                                </li>
                                {/* <li
                                    className="mt-3 flex cursor-pointer items-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] hover:border hover:text-white hover:bg-primary"
                                    onClick={handleDropdownClick} // Close on click
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path
                                            d="M14.1663 4.57416V8.80216C14.1663 8.9829 14.1306 9.16185 14.0613 9.32876C13.992 9.49568 13.8904 9.64726 13.7623 9.77483L9.77434 13.7628C9.64669 13.8909 9.495 13.9926 9.32797 14.0619C9.16094 14.1312 8.98186 14.1669 8.80101 14.1668H4.57434C4.21435 14.167 3.85785 14.0962 3.52523 13.9586C3.1926 13.8209 2.89035 13.6191 2.63577 13.3645C2.38119 13.11 2.17926 12.8078 2.04151 12.4752C1.90377 12.1426 1.83292 11.7862 1.83301 11.4262V4.5735C1.83301 4.21362 1.9039 3.85727 2.04164 3.52479C2.17938 3.19231 2.38127 2.89023 2.63577 2.63579C2.89027 2.38135 3.19241 2.17953 3.52492 2.04187C3.85743 1.90422 4.2138 1.83341 4.57367 1.8335H11.4263C11.7863 1.83341 12.1427 1.90424 12.4753 2.04194C12.8078 2.17964 13.11 2.38151 13.3645 2.63602C13.619 2.89054 13.8209 3.1927 13.9586 3.52525C14.0963 3.8578 14.1664 4.21423 14.1663 4.57416Z"
                                            stroke="currentColor"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        <path
                                            d="M9.36991 14.0499L9.02724 11.3099C8.98799 10.9991 9.02033 10.6835 9.12179 10.3871C9.22325 10.0907 9.39114 9.82139 9.61264 9.59983C9.83413 9.37828 10.1034 9.2103 10.3997 9.10876C10.6961 9.00721 11.0118 8.97478 11.3226 9.01394L14.0626 9.35661M4.57324 5.25928H10.7399M4.57324 7.99994H7.31391M4.57324 10.7406H6.62858"
                                            stroke="currentColor"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                    Delivery Note
                                </li>

                                <li
                                    className="mt-3 flex cursor-pointer items-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] hover:border hover:text-white hover:bg-primary"
                                    onClick={handleDropdownClick} // Close on click
                                >
                                    <svg height="16" width="16" fill="none" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M8.00015 14.6129C7.81311 14.6134 7.62993 14.5597 7.47281 14.4582L6.43015 13.7776C6.38659 13.7508 6.33714 13.7351 6.28613 13.7319C6.23512 13.7286 6.18408 13.7379 6.13748 13.7589L4.95348 14.3116C4.8054 14.3804 4.64245 14.4112 4.47945 14.4011C4.31645 14.3909 4.15856 14.3402 4.02015 14.2536C3.90318 14.1824 3.80626 14.0826 3.7385 13.9637C3.67073 13.8447 3.63436 13.7105 3.63281 13.5736V2.42755C3.63508 2.29048 3.67197 2.1562 3.74003 2.0372C3.8081 1.9182 3.90514 1.81834 4.02215 1.74689C4.16056 1.66022 4.31845 1.60951 4.48145 1.59938C4.64445 1.58925 4.8074 1.62002 4.95548 1.68889L6.13881 2.24155C6.18531 2.26275 6.23629 2.27225 6.2873 2.26923C6.33831 2.26621 6.38781 2.25076 6.43148 2.22422L7.47348 1.54222C7.63062 1.44102 7.81357 1.38721 8.00048 1.38721C8.18739 1.38721 8.37034 1.44102 8.52748 1.54222L9.57015 2.22355C9.6139 2.2502 9.66352 2.26572 9.71465 2.26874C9.76579 2.27176 9.81689 2.2622 9.86348 2.24089L11.0468 1.68822C11.1947 1.61875 11.3578 1.58765 11.5209 1.59779C11.684 1.60793 11.842 1.65897 11.9801 1.74622C12.0968 1.81791 12.1934 1.91788 12.2611 2.03686C12.3288 2.15585 12.3654 2.29 12.3675 2.42689V13.5736C12.3653 13.7103 12.3287 13.8443 12.261 13.9632C12.1933 14.0821 12.0967 14.1819 11.9801 14.2536C11.842 14.3408 11.684 14.3918 11.5209 14.402C11.3578 14.4121 11.1947 14.381 11.0468 14.3116L9.86681 13.7596C9.82009 13.7382 9.76883 13.7287 9.71757 13.7319C9.6663 13.735 9.61659 13.7507 9.57281 13.7776L8.53015 14.4582C8.37227 14.5602 8.18809 14.614 8.00015 14.6129ZM6.26681 13.0669C6.45381 13.0665 6.63686 13.1207 6.79348 13.2229L7.83615 13.9029C7.88484 13.9333 7.94108 13.9494 7.99848 13.9494C8.05587 13.9494 8.11212 13.9333 8.16081 13.9029L9.20415 13.2222C9.34266 13.133 9.50156 13.0803 9.66597 13.0692C9.83038 13.0582 9.99491 13.089 10.1441 13.1589L11.3268 13.7109C11.3729 13.7326 11.4236 13.7425 11.4745 13.7398C11.5254 13.737 11.5747 13.7215 11.6181 13.6949C11.6402 13.6835 11.6589 13.6667 11.6727 13.646C11.6864 13.6254 11.6947 13.6016 11.6968 13.5769V2.42755C11.6947 2.40284 11.6864 2.37905 11.6727 2.35841C11.6589 2.33778 11.6402 2.32097 11.6181 2.30955C11.5748 2.28279 11.5255 2.26726 11.4746 2.26435C11.4237 2.26144 11.3729 2.27125 11.3268 2.29289L10.1435 2.84555C9.99433 2.91531 9.82993 2.94609 9.66565 2.93501C9.50137 2.92394 9.34258 2.87137 9.20415 2.78222L8.16215 2.10089C8.11327 2.07136 8.05725 2.05576 8.00015 2.05576C7.94304 2.05576 7.88702 2.07136 7.83815 2.10089L6.79481 2.78155C6.65636 2.87076 6.49765 2.92364 6.33335 2.93529C6.16906 2.94694 6.00447 2.917 5.85481 2.84822L4.67148 2.29289C4.62536 2.27125 4.57457 2.26144 4.5237 2.26435C4.47284 2.26726 4.4235 2.28279 4.38015 2.30955C4.35813 2.32097 4.33936 2.33778 4.3256 2.35841C4.31184 2.37905 4.30355 2.40284 4.30148 2.42755V13.5736C4.30355 13.5983 4.31184 13.6221 4.3256 13.6427C4.33936 13.6633 4.35813 13.6801 4.38015 13.6916C4.42377 13.7177 4.47308 13.7327 4.52384 13.7355C4.57459 13.7383 4.62526 13.7287 4.67148 13.7076L5.85548 13.1549C5.9848 13.0967 6.12501 13.0667 6.26681 13.0669Z"
                                            fill="currentColor"
                                        />
                                        <path
                                            d="M10.0304 4.93327H5.96908C5.88067 4.93327 5.79589 4.89815 5.73337 4.83564C5.67086 4.77312 5.63574 4.68834 5.63574 4.59993C5.63574 4.51153 5.67086 4.42674 5.73337 4.36423C5.79589 4.30172 5.88067 4.2666 5.96908 4.2666H10.0304C10.1188 4.2666 10.2036 4.30172 10.2661 4.36423C10.3286 4.42674 10.3637 4.51153 10.3637 4.59993C10.3637 4.68834 10.3286 4.77312 10.2661 4.83564C10.2036 4.89815 10.1188 4.93327 10.0304 4.93327ZM10.0304 7.30193H5.96908C5.88067 7.30193 5.79589 7.26682 5.73337 7.2043C5.67086 7.14179 5.63574 7.05701 5.63574 6.9686C5.63574 6.8802 5.67086 6.79541 5.73337 6.7329C5.79589 6.67039 5.88067 6.63527 5.96908 6.63527H10.0304C10.1188 6.63527 10.2036 6.67039 10.2661 6.7329C10.3286 6.79541 10.3637 6.8802 10.3637 6.9686C10.3637 7.05701 10.3286 7.14179 10.2661 7.2043C10.2036 7.26682 10.1188 7.30193 10.0304 7.30193ZM7.99974 9.6666H5.96908C5.88067 9.6666 5.79589 9.63148 5.73337 9.56897C5.67086 9.50646 5.63574 9.42167 5.63574 9.33327C5.63574 9.24486 5.67086 9.16008 5.73337 9.09757C5.79589 9.03505 5.88067 8.99994 5.96908 8.99994H7.99974C8.08815 8.99994 8.17293 9.03505 8.23544 9.09757C8.29796 9.16008 8.33308 9.24486 8.33308 9.33327C8.33308 9.42167 8.29796 9.50646 8.23544 9.56897C8.17293 9.63148 8.08815 9.6666 7.99974 9.6666Z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                    Packing Slip
                                </li> */}
                            </ul>
                        </div>
                    )}
                </div>

                {isSendInvoice && !voidStatus ? (
                    <>
                        <div ref={sendRef} className="relative">
                            <button
                                className={`${
                                    selectedButton === 'send' ? 'rounded-[6px] bg-primary text-white !outline-none' : ''
                                } flex items-center gap-2 hover:rounded-[6px] border-r py-2 pr-3 before:inline-block hover:bg-primary hover:text-white`}
                                onClick={() => setIsSendOpen(!isSendOpen)}
                            >
                                <IconSend />
                                Send
                                <IconCaretDown />
                            </button>

                            {/* DROPDOWN MENU */}

                            {isSendOpen && (
                                <div className="absolute  z-50 mt-2 w-[190px] rounded-md border bg-white shadow-lg">
                                    <ul className="mx-2 py-2">
                                        <DynamicLinkCover link={`${invoice?.id}/email`}>
                                            <li
                                                className="flex cursor-pointer  items-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] hover:border hover:text-white hover:bg-primary"
                                                onClick={handleDropdownClick} // Close on click
                                            >
                                                <IconSend />
                                                Send Now
                                            </li>
                                        </DynamicLinkCover>
                                        {draftStatus && !paidStatus ? (
                                            <>
                                                <Schedule_invoice invoice={invoice} />
                                            </>
                                        ) : (
                                            <>
                                                {' '}
                                                <li
                                                    className="mt-3 flex cursor-pointer items-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] hover:border hover:text-white hover:bg-primary"
                                                    onClick={handleDropdownClick} // Close on click
                                                >
                                                    <IconShare />
                                                    Share Link
                                                </li>
                                            </>
                                        )}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </>
                ) : null}

                {isDelete && <Delete_invoice invoice={invoice} />}

                {voidStatus && (
                    <>
                        <UndoVoidInvoice invoice={invoice} />
                    </>
                )}

                <div ref={moreOptionsRef} className="relative">
                    <button
                        className={`${
                            selectedButton === 'more' ? 'rounded-[6px] bg-primary text-white !outline-none' : ''
                        } -mb-[1px] flex items-center rounded-[6px] p-3.5 py-2.5 before:inline-block hover:bg-primary hover:text-white`}
                        onClick={() => setIsMoreOptionsOpen(!isMoreOptionsOpen)}
                    >
                        <svg height="15" width="4" fill="none" viewBox="0 0 4 15" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M2.1155 3.41683C1.74648 3.41683 1.39258 3.27023 1.13165 3.0093C0.870712 2.74837 0.724121 2.39446 0.724121 2.02545C0.724121 1.65643 0.870712 1.30253 1.13165 1.04159C1.39258 0.780659 1.74648 0.634068 2.1155 0.634068C2.48452 0.634068 2.83842 0.780659 3.09935 1.04159C3.36029 1.30253 3.50688 1.65643 3.50688 2.02545C3.50688 2.39446 3.36029 2.74837 3.09935 3.0093C2.83842 3.27023 2.48452 3.41683 2.1155 3.41683ZM2.1155 8.98234C1.74648 8.98234 1.39258 8.83575 1.13165 8.57481C0.870712 8.31388 0.724121 7.95998 0.724121 7.59096C0.724121 7.22194 0.870712 6.86804 1.13165 6.60711C1.39258 6.34617 1.74648 6.19958 2.1155 6.19958C2.48452 6.19958 2.83842 6.34617 3.09935 6.60711C3.36029 6.86804 3.50688 7.22194 3.50688 7.59096C3.50688 7.95998 3.36029 8.31388 3.09935 8.57481C2.83842 8.83575 2.48452 8.98234 2.1155 8.98234ZM2.1155 14.5479C1.74648 14.5479 1.39258 14.4013 1.13165 14.1403C0.870712 13.8794 0.724121 13.5255 0.724121 13.1565C0.724121 12.7875 0.870712 12.4336 1.13165 12.1726C1.39258 11.9117 1.74648 11.7651 2.1155 11.7651C2.48452 11.7651 2.83842 11.9117 3.09935 12.1726C3.36029 12.4336 3.50688 12.7875 3.50688 13.1565C3.50688 13.5255 3.36029 13.8794 3.09935 14.1403C2.83842 14.4013 2.48452 14.5479 2.1155 14.5479Z"
                                fill="currentColor"
                            />
                        </svg>
                    </button>

                    {/* DROPDOWN MENU */}
                    {isMoreOptionsOpen && (
                        <div className="absolute 2xl:right-0 z-50 mt-2 w-[220px] rounded-md border bg-white shadow-lg">
                            <ul className="mx-2 py-2">
                                {/* <li
                                    className="flex cursor-pointer  items-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] hover:border hover:text-white hover:bg-primary"
                                    onClick={handleDropdownClick} // Close on click
                                >
                                    <svg height="14" width="14" fill="none" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M3.50016 9.3335H2.91683C2.76212 9.3335 2.61375 9.27204 2.50435 9.16264C2.39495 9.05325 2.3335 8.90487 2.3335 8.75016V2.91683C2.3335 2.76212 2.39495 2.61375 2.50435 2.50435C2.61375 2.39495 2.76212 2.3335 2.91683 2.3335H8.75016C8.90487 2.3335 9.05325 2.39495 9.16264 2.50435C9.27204 2.61375 9.3335 2.76212 9.3335 2.91683V3.50016M5.25016 11.6668H11.0835C11.2382 11.6668 11.3866 11.6054 11.496 11.496C11.6054 11.3866 11.6668 11.2382 11.6668 11.0835V5.25016C11.6668 5.09545 11.6054 4.94708 11.496 4.83768C11.3866 4.72829 11.2382 4.66683 11.0835 4.66683H5.25016C5.09545 4.66683 4.94708 4.72829 4.83768 4.83768C4.72829 4.94708 4.66683 5.09545 4.66683 5.25016V11.0835C4.66683 11.2382 4.72829 11.3866 4.83768 11.496C4.94708 11.6054 5.09545 11.6668 5.25016 11.6668Z"
                                            stroke="currentColor"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                    Duplicate
                                </li> */}

                                {/* <li
                                    className="mt-3 flex  cursor-pointer items-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] hover:border hover:text-white hover:bg-primary"
                                    onClick={handleDropdownClick} // Close on click
                                >
                                    <svg height="14" width="14" fill="none" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M4.92188 5.25C4.92188 5.16298 4.95645 5.07952 5.01798 5.01798C5.07952 4.95645 5.16298 4.92188 5.25 4.92188H8.75C8.83702 4.92188 8.92048 4.95645 8.98202 5.01798C9.04356 5.07952 9.07812 5.16298 9.07812 5.25C9.07812 5.33702 9.04356 5.42048 8.98202 5.48202C8.92048 5.54355 8.83702 5.57812 8.75 5.57812H5.25C5.16298 5.57812 5.07952 5.54355 5.01798 5.48202C4.95645 5.42048 4.92188 5.33702 4.92188 5.25ZM5.25 7.32812H8.75C8.83702 7.32812 8.92048 7.29356 8.98202 7.23202C9.04356 7.17048 9.07812 7.08702 9.07812 7C9.07812 6.91298 9.04356 6.82952 8.98202 6.76798C8.92048 6.70645 8.83702 6.67188 8.75 6.67188H5.25C5.16298 6.67188 5.07952 6.70645 5.01798 6.76798C4.95645 6.82952 4.92188 6.91298 4.92188 7C4.92188 7.08702 4.95645 7.17048 5.01798 7.23202C5.07952 7.29356 5.16298 7.32812 5.25 7.32812ZM7 8.42188H5.25C5.16298 8.42188 5.07952 8.45644 5.01798 8.51798C4.95645 8.57952 4.92188 8.66298 4.92188 8.75C4.92188 8.83702 4.95645 8.92048 5.01798 8.98202C5.07952 9.04356 5.16298 9.07812 5.25 9.07812H7C7.08702 9.07812 7.17048 9.04356 7.23202 8.98202C7.29356 8.92048 7.32812 8.83702 7.32812 8.75C7.32812 8.66298 7.29356 8.57952 7.23202 8.51798C7.17048 8.45644 7.08702 8.42188 7 8.42188ZM12.1406 2.625V8.56898C12.1408 8.66956 12.1211 8.76917 12.0826 8.86209C12.0441 8.95501 11.9876 9.0394 11.9164 9.11039L9.11039 11.9164C9.0394 11.9876 8.95501 12.0441 8.86209 12.0826C8.76917 12.1211 8.66956 12.1408 8.56898 12.1406H2.625C2.42194 12.1406 2.2272 12.06 2.08362 11.9164C1.94004 11.7728 1.85938 11.5781 1.85938 11.375V2.625C1.85938 2.42194 1.94004 2.2272 2.08362 2.08362C2.2272 1.94004 2.42194 1.85938 2.625 1.85938H11.375C11.5781 1.85938 11.7728 1.94004 11.9164 2.08362C12.06 2.2272 12.1406 2.42194 12.1406 2.625ZM2.625 11.4844H8.42188V8.75C8.42188 8.66298 8.45644 8.57952 8.51798 8.51798C8.57952 8.45644 8.66298 8.42188 8.75 8.42188H11.4844V2.625C11.4844 2.59599 11.4729 2.56817 11.4523 2.54766C11.4318 2.52715 11.404 2.51562 11.375 2.51562H2.625C2.59599 2.51562 2.56817 2.52715 2.54766 2.54766C2.52715 2.56817 2.51562 2.59599 2.51562 2.625V11.375C2.51562 11.404 2.52715 11.4318 2.54766 11.4523C2.56817 11.4729 2.59599 11.4844 2.625 11.4844ZM11.0206 9.07812H9.07812V11.0206L11.0206 9.07812Z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                    Create Credit Note
                                </li> */}

                                {/* {invoice?.status !== 'draft' && (invoice?.payment_link === undefined || !invoice?.payment_link || invoice?.payment_link?.length === 0) && (
                                    <GeneratePaymentLinkOfInvoice invoice={invoice} />
                                )} */}
                                {invoice?.status !== 'draft' && (
                                    <GeneratePaymentLinkOfInvoice invoice={invoice} />
                                )}

                                {invoice?.payment_link?.length > 0 && (
                                    <Link href={invoice?.payment_link} target="_blank">
                                        <li className="mt-3 flex cursor-pointer items-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] hover:border hover:text-white hover:bg-primary">
                                            <>
                                                <svg height="14" width="14" fill="none" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                        d="M4.92188 5.25C4.92188 5.16298 4.95645 5.07952 5.01798 5.01798C5.07952 4.95645 5.16298 4.92188 5.25 4.92188H8.75C8.83702 4.92188 8.92048 4.95645 8.98202 5.01798C9.04356 5.07952 9.07812 5.16298 9.07812 5.25C9.07812 5.33702 9.04356 5.42048 8.98202 5.48202C8.92048 5.54355 8.83702 5.57812 8.75 5.57812H5.25C5.16298 5.57812 5.07952 5.54355 5.01798 5.48202C4.95645 5.42048 4.92188 5.33702 4.92188 5.25ZM5.25 7.32812H8.75C8.83702 7.32812 8.92048 7.29356 8.98202 7.23202C9.04356 7.17048 9.07812 7.08702 9.07812 7C9.07812 6.91298 9.04356 6.82952 8.98202 6.76798C8.92048 6.70645 8.83702 6.67188 8.75 6.67188H5.25C5.16298 6.67188 5.07952 6.70645 5.01798 6.76798C4.95645 6.82952 4.92188 6.91298 4.92188 7C4.92188 7.08702 4.95645 7.17048 5.01798 7.23202C5.07952 7.29356 5.16298 7.32812 5.25 7.32812ZM7 8.42188H5.25C5.16298 8.42188 5.07952 8.45644 5.01798 8.51798C4.95645 8.57952 4.92188 8.66298 4.92188 8.75C4.92188 8.83702 4.95645 8.92048 5.01798 8.98202C5.07952 9.04356 5.16298 9.07812 5.25 9.07812H7C7.08702 9.07812 7.17048 9.04356 7.23202 8.98202C7.29356 8.92048 7.32812 8.83702 7.32812 8.75C7.32812 8.66298 7.29356 8.57952 7.23202 8.51798C7.17048 8.45644 7.08702 8.42188 7 8.42188ZM12.1406 2.625V8.56898C12.1408 8.66956 12.1211 8.76917 12.0826 8.86209C12.0441 8.95501 11.9876 9.0394 11.9164 9.11039L9.11039 11.9164C9.0394 11.9876 8.95501 12.0441 8.86209 12.0826C8.76917 12.1211 8.66956 12.1408 8.56898 12.1406H2.625C2.42194 12.1406 2.2272 12.06 2.08362 11.9164C1.94004 11.7728 1.85938 11.5781 1.85938 11.375V2.625C1.85938 2.42194 1.94004 2.2272 2.08362 2.08362C2.2272 1.94004 2.42194 1.85938 2.625 1.85938H11.375C11.5781 1.85938 11.7728 1.94004 11.9164 2.08362C12.06 2.2272 12.1406 2.42194 12.1406 2.625ZM2.625 11.4844H8.42188V8.75C8.42188 8.66298 8.45644 8.57952 8.51798 8.51798C8.57952 8.45644 8.66298 8.42188 8.75 8.42188H11.4844V2.625C11.4844 2.59599 11.4729 2.56817 11.4523 2.54766C11.4318 2.52715 11.404 2.51562 11.375 2.51562H2.625C2.59599 2.51562 2.56817 2.52715 2.54766 2.54766C2.52715 2.56817 2.51562 2.59599 2.51562 2.625V11.375C2.51562 11.404 2.52715 11.4318 2.54766 11.4523C2.56817 11.4729 2.59599 11.4844 2.625 11.4844ZM11.0206 9.07812H9.07812V11.0206L11.0206 9.07812Z"
                                                        fill="currentColor"
                                                    />
                                                </svg>
                                                Pay Now
                                            </>
                                        </li>
                                    </Link>
                                )}

                                {/* <li
                                    className="mt-3 flex cursor-pointer items-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] hover:border hover:text-white hover:bg-primary"
                                    onClick={handleDropdownClick} // Close on click
                                >
                                    <svg height="14" width="14" fill="none" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_5793_9056)">
                                            <path
                                                d="M9.49731 5.37756C9.53806 5.4182 9.57038 5.46647 9.59244 5.51963C9.61449 5.57278 9.62585 5.62976 9.62585 5.68731C9.62585 5.74485 9.61449 5.80183 9.59244 5.85498C9.57038 5.90814 9.53806 5.95642 9.49731 5.99706L6.87231 8.62206C6.83167 8.6628 6.7834 8.69512 6.73024 8.71718C6.67709 8.73923 6.62011 8.75059 6.56256 8.75059C6.50502 8.75059 6.44804 8.73923 6.39489 8.71718C6.34173 8.69512 6.29345 8.6628 6.25281 8.62206L4.94031 7.30956C4.89964 7.26888 4.86737 7.22059 4.84536 7.16744C4.82334 7.11429 4.81201 7.05733 4.81201 6.99981C4.81201 6.94228 4.82334 6.88532 4.84536 6.83217C4.86737 6.77902 4.89964 6.73073 4.94031 6.69006C4.98099 6.64938 5.02928 6.61711 5.08243 6.5951C5.13558 6.57308 5.19254 6.56175 5.25006 6.56175C5.30759 6.56175 5.36455 6.57308 5.4177 6.5951C5.47085 6.61711 5.51914 6.64938 5.55981 6.69006L6.56256 7.69368L8.87781 5.37756C8.91845 5.33681 8.96673 5.30449 9.01989 5.28243C9.07304 5.26038 9.13002 5.24902 9.18756 5.24902C9.24511 5.24902 9.30209 5.26038 9.35524 5.28243C9.4084 5.30449 9.45667 5.33681 9.49731 5.37756Z"
                                                fill="currentColor"
                                                fillRule="evenodd"
                                            />
                                            <path
                                                d="M2.625 0H11.375C11.8391 0 12.2842 0.184374 12.6124 0.512563C12.9406 0.840752 13.125 1.28587 13.125 1.75V12.25C13.125 12.7141 12.9406 13.1592 12.6124 13.4874C12.2842 13.8156 11.8391 14 11.375 14H2.625C2.16087 14 1.71575 13.8156 1.38756 13.4874C1.05937 13.1592 0.875 12.7141 0.875 12.25V11.375H1.75V12.25C1.75 12.4821 1.84219 12.7046 2.00628 12.8687C2.17038 13.0328 2.39294 13.125 2.625 13.125H11.375C11.6071 13.125 11.8296 13.0328 11.9937 12.8687C12.1578 12.7046 12.25 12.4821 12.25 12.25V1.75C12.25 1.51794 12.1578 1.29538 11.9937 1.13128C11.8296 0.967187 11.6071 0.875 11.375 0.875H2.625C2.39294 0.875 2.17038 0.967187 2.00628 1.13128C1.84219 1.29538 1.75 1.51794 1.75 1.75V2.625H0.875V1.75C0.875 1.28587 1.05937 0.840752 1.38756 0.512563C1.71575 0.184374 2.16087 0 2.625 0Z"
                                                fill="currentColor"
                                            />
                                            <path
                                                d="M0.875 4.375V3.9375C0.875 3.82147 0.921094 3.71019 1.00314 3.62814C1.08519 3.54609 1.19647 3.5 1.3125 3.5C1.42853 3.5 1.53981 3.54609 1.62186 3.62814C1.70391 3.71019 1.75 3.82147 1.75 3.9375V4.375H2.1875C2.30353 4.375 2.41481 4.42109 2.49686 4.50314C2.57891 4.58519 2.625 4.69647 2.625 4.8125C2.625 4.92853 2.57891 5.03981 2.49686 5.12186C2.41481 5.20391 2.30353 5.25 2.1875 5.25H0.4375C0.321468 5.25 0.210188 5.20391 0.128141 5.12186C0.0460936 5.03981 0 4.92853 0 4.8125C0 4.69647 0.0460936 4.58519 0.128141 4.50314C0.210188 4.42109 0.321468 4.375 0.4375 4.375H0.875ZM0.875 7V6.5625C0.875 6.44647 0.921094 6.33519 1.00314 6.25314C1.08519 6.17109 1.19647 6.125 1.3125 6.125C1.42853 6.125 1.53981 6.17109 1.62186 6.25314C1.70391 6.33519 1.75 6.44647 1.75 6.5625V7H2.1875C2.30353 7 2.41481 7.04609 2.49686 7.12814C2.57891 7.21019 2.625 7.32147 2.625 7.4375C2.625 7.55353 2.57891 7.66481 2.49686 7.74686C2.41481 7.82891 2.30353 7.875 2.1875 7.875H0.4375C0.321468 7.875 0.210188 7.82891 0.128141 7.74686C0.0460936 7.66481 0 7.55353 0 7.4375C0 7.32147 0.0460936 7.21019 0.128141 7.12814C0.210188 7.04609 0.321468 7 0.4375 7H0.875ZM0.875 9.625V9.1875C0.875 9.07147 0.921094 8.96019 1.00314 8.87814C1.08519 8.79609 1.19647 8.75 1.3125 8.75C1.42853 8.75 1.53981 8.79609 1.62186 8.87814C1.70391 8.96019 1.75 9.07147 1.75 9.1875V9.625H2.1875C2.30353 9.625 2.41481 9.67109 2.49686 9.75314C2.57891 9.83519 2.625 9.94647 2.625 10.0625C2.625 10.1785 2.57891 10.2898 2.49686 10.3719C2.41481 10.4539 2.30353 10.5 2.1875 10.5H0.4375C0.321468 10.5 0.210188 10.4539 0.128141 10.3719C0.0460936 10.2898 0 10.1785 0 10.0625C0 9.94647 0.0460936 9.83519 0.128141 9.75314C0.210188 9.67109 0.321468 9.625 0.4375 9.625H0.875Z"
                                                fill="currentColor"
                                            />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_5793_9056">
                                                <rect height="14" width="14" fill="white" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                    Change Template
                                </li> */}

                                {/* <li
                                    className="mt-3 flex cursor-pointer items-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] hover:border hover:text-white hover:bg-primary"
                                    onClick={handleDropdownClick} // Close on click
                                >
                                    <svg height="12" width="12" fill="none" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_5793_9063)">
                                            <path
                                                d="M6 0C2.69446 0 0 2.69446 0 6C0 9.306 2.69446 12 6 12C9.02538 12 11.5385 9.744 11.9423 6.822C11.9594 6.72989 11.9576 6.63528 11.937 6.54388C11.9165 6.45249 11.8776 6.36622 11.8227 6.29029C11.7678 6.21437 11.6981 6.15037 11.6178 6.10217C11.5375 6.05397 11.4482 6.02258 11.3554 6.00989C11.2626 5.99719 11.1682 6.00347 11.0778 6.02833C10.9875 6.0532 10.9032 6.09613 10.83 6.15454C10.7567 6.21294 10.6961 6.28561 10.6517 6.36813C10.6074 6.45065 10.5803 6.54131 10.572 6.63462C10.2614 8.88231 8.34046 10.6154 6 10.6154C3.44308 10.6154 1.38462 8.55738 1.38462 6C1.38462 3.44308 3.44308 1.38462 6 1.38462C7.49354 1.38462 8.81954 2.09308 9.66369 3.18738L8.84123 4.00985C8.772 4.07908 8.754 4.19031 8.78354 4.28354C8.81123 4.37677 8.88923 4.43677 8.98569 4.45662C10.2305 4.70123 11.6658 4.59323 11.7258 4.58631C11.7867 4.57535 11.8423 4.54508 11.8846 4.5C11.9262 4.45938 11.9631 4.41692 11.9714 4.35554C11.9783 4.29554 12.0868 2.84769 11.8412 1.60108C11.8339 1.55466 11.8139 1.51119 11.7833 1.4755C11.7527 1.43981 11.7129 1.4133 11.6682 1.39892C11.574 1.37031 11.4632 1.38738 11.3945 1.45662L10.6445 2.20662C9.54369 0.863077 7.86785 0 6 0Z"
                                                fill="currentColor"
                                            />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_5793_9063">
                                                <rect height="12" width="12" fill="white" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                    Make Recurring
                                </li> */}

                                {!voidStatus && (
                                    <li className="mt-3 flex cursor-pointer items-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] hover:border hover:text-white hover:bg-primary">
                                        <VoidInvoice invoice={invoice} onComplete={handleDropdownClick} />
                                    </li>
                                )}

                                {/* <li
                                    className="mt-3 flex cursor-pointer items-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] hover:border hover:text-white hover:bg-primary"
                                    onClick={handleDropdownClick} // Close on click
                                >
                                    <svg height="14" width="14" fill="none" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M10.0526 11.7928L10.0106 11.4988C9.78931 11.4502 9.60712 11.3818 9.464 11.2935C9.32089 11.2052 9.18575 11.0959 9.05859 10.9657L8.77159 11.0946C8.71831 11.1218 8.66386 11.1288 8.60825 11.1156C8.55264 11.1024 8.50909 11.0705 8.47759 11.0199L8.38542 10.8595C8.34653 10.8086 8.33253 10.7527 8.34342 10.6921C8.35431 10.6314 8.38406 10.5805 8.43267 10.5392L8.66717 10.3409C8.59523 10.1278 8.55925 9.92713 8.55925 9.73891C8.55925 9.55108 8.59523 9.35061 8.66717 9.1375L8.43267 8.93858C8.38406 8.89736 8.35431 8.84661 8.34342 8.78633C8.33253 8.72605 8.34653 8.67025 8.38542 8.61891L8.47759 8.4585C8.5087 8.40794 8.55225 8.37605 8.60825 8.36283C8.66386 8.34961 8.71831 8.35641 8.77159 8.38325L9.05859 8.51216C9.18575 8.38227 9.32089 8.27261 9.464 8.18316C9.60712 8.09372 9.7895 8.02469 10.0112 7.97608L10.052 7.68208C10.0644 7.62141 10.0905 7.57105 10.1302 7.531C10.1702 7.49133 10.2218 7.4715 10.2848 7.4715H10.4463C10.5089 7.4715 10.5603 7.49152 10.6003 7.53158C10.6404 7.57163 10.6664 7.6218 10.6785 7.68208L10.7199 7.97608C10.9416 8.02469 11.124 8.09313 11.2671 8.18141C11.4102 8.26969 11.5453 8.37897 11.6725 8.50925L11.9595 8.38033C12.0128 8.35311 12.0672 8.34611 12.1228 8.35933C12.1784 8.37255 12.222 8.40444 12.2535 8.455L12.3457 8.61541C12.3846 8.66636 12.3986 8.72216 12.3877 8.78283C12.3768 8.8435 12.347 8.89425 12.2984 8.93508L12.0639 9.13341C12.1355 9.34691 12.1713 9.54777 12.1713 9.736C12.1713 9.92422 12.1355 10.1247 12.0639 10.3374L12.2984 10.5357C12.347 10.577 12.3768 10.6279 12.3877 10.6886C12.3986 10.7492 12.3846 10.8051 12.3457 10.856L12.2535 11.0164C12.222 11.067 12.179 11.0989 12.1246 11.1121C12.0701 11.1253 12.0163 11.1185 11.963 11.0917L11.6725 10.9657C11.5453 11.0959 11.4102 11.2052 11.2671 11.2935C11.1236 11.3818 10.9412 11.4502 10.7199 11.4988L10.6785 11.7928C10.6664 11.8531 10.6404 11.9033 10.6003 11.9433C10.5603 11.9834 10.5089 12.0034 10.4463 12.0034H10.2848C10.2218 12.0034 10.1702 11.9834 10.1302 11.9433C10.0905 11.9033 10.0646 11.8531 10.0526 11.7928ZM10.3653 10.9937C10.7086 10.9937 11.004 10.8702 11.2513 10.6232C11.4983 10.3759 11.6218 10.0806 11.6218 9.73716C11.6218 9.39377 11.4983 9.09861 11.2513 8.85166C11.0044 8.60472 10.709 8.48125 10.3653 8.48125C10.0215 8.48125 9.72631 8.60472 9.47975 8.85166C9.2332 9.09861 9.10953 9.39377 9.10875 9.73716C9.10798 10.0806 9.23164 10.3759 9.47975 10.6232C9.72786 10.8706 10.023 10.9941 10.3653 10.9937ZM6.70834 7.44933C6.58778 7.44933 6.48278 7.40461 6.39334 7.31516C6.30389 7.22572 6.25917 7.12072 6.25917 7.00016C6.25917 6.87961 6.30389 6.77461 6.39334 6.68516C6.48278 6.59572 6.58778 6.551 6.70834 6.551C6.82889 6.551 6.93389 6.59572 7.02334 6.68516C7.11278 6.77461 7.1575 6.87961 7.1575 7.00016C7.1575 7.12072 7.11278 7.22572 7.02334 7.31516C6.93389 7.40461 6.82889 7.44933 6.70834 7.44933ZM2.91667 11.6668C2.83384 11.6668 2.76442 11.639 2.70842 11.5834C2.65242 11.5278 2.62462 11.4584 2.625 11.3752C2.62539 11.2919 2.6532 11.2225 2.70842 11.1669C2.76364 11.1113 2.83306 11.0835 2.91667 11.0835H3.79167V3.27616C3.79167 3.01483 3.88345 2.79239 4.067 2.60883C4.25056 2.42527 4.473 2.3335 4.73434 2.3335H7.51625C7.71731 2.3335 7.89542 2.38891 8.05059 2.49975C8.20575 2.61019 8.31814 2.74922 8.38775 2.91683H9.26625C9.52681 2.91683 9.74906 3.00861 9.933 3.19216C10.1166 3.37572 10.2083 3.59816 10.2083 3.8595V6.01316C10.2083 6.096 10.1805 6.16541 10.1249 6.22141C10.0693 6.27741 9.99989 6.30522 9.91667 6.30483C9.83345 6.30444 9.76403 6.27663 9.70842 6.22141C9.65281 6.16619 9.625 6.09677 9.625 6.01316V3.8595C9.625 3.7545 9.59136 3.66836 9.52409 3.60108C9.45681 3.5338 9.37086 3.50016 9.26625 3.50016H8.45834V6.75108C8.45834 6.8483 8.42742 6.92122 8.36559 6.96983C8.30414 7.01844 8.23784 7.04275 8.16667 7.04275C8.0955 7.04275 8.0292 7.01844 7.96775 6.96983C7.90592 6.92122 7.875 6.8483 7.875 6.75108V3.27558C7.875 3.17097 7.84136 3.08502 7.77409 3.01775C7.70681 2.95047 7.62086 2.91683 7.51625 2.91683H4.73375C4.62914 2.91683 4.5432 2.95047 4.47592 3.01775C4.40864 3.08502 4.375 3.17116 4.375 3.27616V11.0835H7.035C7.13223 11.0835 7.20456 11.1144 7.252 11.1762C7.29945 11.2377 7.32317 11.304 7.32317 11.3752C7.32317 11.4463 7.29945 11.5126 7.252 11.5741C7.20456 11.6355 7.13203 11.6664 7.03442 11.6668H2.91667Z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                    Preferences
                                </li> */}
                            </ul>
                        </div>
                    )}
                </div>

                


            </div>
        </div>
    );
}
