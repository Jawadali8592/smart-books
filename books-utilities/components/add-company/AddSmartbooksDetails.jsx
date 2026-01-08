'use client';
import React, { useEffect, useState, useCallback } from 'react';
import { DropDownDownArrow, searchIcon } from '../global/SVGS/AllSvgs';
import { get, set, useForm } from 'react-hook-form';
import Bluebtn from '../global/Bluebtn';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import GlobalTextInput from '../../../components/global/GlobalTextInput';
import TransparentBtn from '../../../components/global/TransparentBtn';
import axios from 'axios';
import { toast } from 'sonner';
import Loader from '../global/Loder/Loader';
import { bookkeepingMethod, currencies, industries, timeZones, vatSchemeDropDown } from '@/app/constants/dropdowns';
import { Languages } from '@/app/constants/dropdowns';
import GlobalDropdown from '../../../components/global/GlobalDropdown';
import ReactPhoneInput from '../../../components/global/ReactPhoneInput';
import VerifyOtp from './VerifyOtp';
// import getcompany_officers from '@/books-utilities/utils/actions/get_company_officers';
import { useMutation } from '@tanstack/react-query';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import { add_company_fn } from '@/books-utilities/utils/All_apis/APIS';
import SelectCountry from '../../../components/global/SelectCountry';
import { c_types } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import GlobalDropdown_advance from '../../../components/global/GlobalDropdown_advance';
import getFormattedTimeZone from '@/books-utilities/utils/actions/CurrentTimeZone';

import get_company_dates from '@/books-utilities/utils/actions/get_company_dates';
import IndustryAutoSelectDropdown from './IndustryAutoSelectDropdown';
import revalidate from '@/books-utilities/utils/actions/revalidations';
// import Currency_dropdown_rhf from '../global/Currency_dropdown_rhf';
import { add_organization } from '@/console-utilities/utils/URLS/BackendEndPoints';
import { company_house_api_path, create_company_path } from '@/books-utilities/utils/paths/Backend_paths';
import { books_starting_path } from '@/components/module_paths';
import Currency_dropdown_rhf from '../global/Currency_dropdown_rhf';
import { firstHalfOrgData_lc_key } from '@/books-utilities/utils/react_query_keys/All_local_storage_keys';
import { checkDateGap } from '@/books-utilities/utils/helper_functions/date_helper_functions';
import custom_router_hook from '@/books-utilities/context/custom_router';
import Dynamic_btn from '../global/Dynamic_btn';

export default function AddSmartbooksDetails({ step, samecountry, organization, is_phone_created }) {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { start_routing } = custom_router_hook();
    const [timeZone, setTimeZone] = useState('');
    const [loading, setLoading] = useState(false);
    const [companiesdata, setCompaniesdata] = useState([]);
    const [showCompanies, setShowCompanies] = useState(false);
    const [companiesToShow, setCompaniesToShow] = useState(0);
    const [selectCompany, setSelectCompany] = useState(null);
    const [state, setState] = useState(false);
    const companyID = searchParams.get('selectedCompany');
    const [isCheckNumberVerified, setisCheckNumberVerified] = useState(true);
    const [ShowCompanyDetail, setShowCompanyDetail] = useState(false);
    const [companynumbererrors, setcompanynumbererrors] = useState(false);
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    const [countryDetail, setcountryDetail] = useState(null);
    const [isEdit, setIsEdit] = useState(false);
    const [isFiscalEdit, setIsFiscalEdit] = useState(true);
    const [firstYear, setfirstYear] = useState(false);
    const [fiscalYear, setfiscalYear] = useState(false);
    const [fiscal_year_range, setFiscal_year_range] = useState([]);
    const [FiscalError, setFiscalError] = useState(false);

    const { push, replace, back } = useRouter();
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        getValues,
        reset,
        formState: { errors },
    } = useForm();

    const formMethods = {
        register,
        handleSubmit,
        watch,
        setValue,
        getValues,
        reset,
        errors,
    };

    // useEffect(() => {
    //     if (organization) {
    //         setValue('name', organization.name || '');
    //         setValue('reg_no', organization.reg_no || '');
    //         setValue('address_1', organization.address_1 || '');
    //         setValue('address_2', organization.address_2 || '');
    //         setValue('city', organization.city || '');
    //         setValue('business_type', organization.business_type || '');
    //         setValue('post_code', organization.post_code || '');
    //         setValue('country', organization.country || '');
    //         setValue('primary_contact', organization.primary_contact || '');
    //         setValue('first_name', organization.first_name || '');
    //         setValue('last_name', organization.last_name || '');
    //         setValue('phone', organization.phone || '');
    //         setValue('languages', organization.languages || 'English');
    //         setValue('time_zone', organization.time_zone || '(GMT +05:00) GMT +05:00 (Asia/Karachi)');
    //         setValue('currency', organization.currency || '(GMT +05:00) GMT +05:00 (Asia/Karachi)');
    //     }
    // }, [organization]);

    const isVatStatus = watch('tax_status');
    const starts_on = watch('starts_on');
    const ends_on = watch('ends_on');

    useEffect(() => {
        window.scrollTo(0, 913);
    }, []);

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => add_company_fn({ url, payload }),
        onError: (error, variables, context) => {
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            localStorage.removeItem(firstHalfOrgData_lc_key);

            let path = `${books_starting_path}/${data?.payload?.id}/home`;
            start_routing(path, 'replace');
            toast.success(`Your Company is created hang on...`);

            // if(data){
            //     replace(`/books/${data?.payload?.id}/home`);
            // }

            // if (!data?.success) {
            //     return toast.error('Something went wrong please try again later!');
            // }

            // if (data?.payload?.tenant?.is_subdomain) {
            //     await revalidate();
            //     replace(`/books/${data?.payload?.id}/home`);
            // } else {
            //     await revalidate();
            //     push(pathname + `?step=4&org_id=${data?.payload?.id}&company_name=${data?.payload?.name}`);
            // }
        },
    });

    // console.log(organization);

    const BussinessType = searchParams.get('business_type');
    const is_importing = searchParams.get('import');

    const CompanySelected = async (e) => {
        e.preventDefault();
        if (!selectCompany) {
            toast.error(`please enter authentic company details`);
            return;
        }
        setLoading(true);
        await axios
            .get(company_house_api_path, { params: { name: selectCompany } })
            .then((result) => {
                setLoading(false);
                setShowCompanies(true);
                const items = result?.data?.payload?.items || [result.data.payload];
                setCompaniesdata(items);
                if (items?.length > 15) {
                    setCompaniesToShow(Math.ceil(items.length / 2));
                } else {
                    setCompaniesToShow(items?.length);
                }
            })
            .catch((err) => {
                setLoading(false);
                setCompaniesdata([]);
                if (err.response?.data?.msg) {
                    toast.error(err.response.data.msg);
                } else {
                    toast.error(err.message);
                }
            });
    };

    // const companyRegNumber = organization?.reg_no;

    // const [companyRegNumber, setCompanyRegNumber] = useState(null);

    const [companyDates, setCompanyDates] = useState(null);

    const fetchCompanyDates = async () => {
        let { reg_no } = JSON.parse(localStorage.getItem(firstHalfOrgData_lc_key));

        let companyRegNumber = reg_no;

        if (!companyRegNumber) return;

        let dates = await get_company_dates({ companyNumber: companyRegNumber });

        if (dates === 404) {
            // setIsFiscalEdit(true);
            return;
        }

        if (dates && !companyDates) {
            setCompanyDates(dates);

            if (!starts_on) {
                let startDate = dates?.period_start_on ? new Date(dates?.period_start_on).toISOString().substr(0, 10) : null;
                if (startDate) {
                    setIsFiscalEdit(false);
                    setValue('starts_on', startDate);
                }
            }
            if (!ends_on) {
                let endate = dates?.period_end_on ? new Date(dates?.period_end_on).toISOString().substr(0, 10) : null;
                if (endate) {
                    setIsFiscalEdit(false);
                    setValue('ends_on', endate);
                }
            }
        }
    };

    // console.log(starts_on , ends_on)

    useEffect(() => {
        fetchCompanyDates();
    }, [organization]);

    useEffect(() => {
        setFiscal_year_range([starts_on || companyDates?.period_start_on, ends_on || companyDates?.period_end_on]);
    }, [ends_on, starts_on, companyDates]);

    const set_officers_data = (n) => {
        let name = n.split(',');
        let firstname = name[1] || '';
        let lastname = name[0] || '';
        setValue('first_name', firstname);
        setValue('last_name', lastname);
    };

    function companydata(obj) {
        let objtoset = {};

        objtoset.name = obj?.company_name || obj?.title || '';
        objtoset.reg_no = obj?.company_number || '';
        objtoset.address_1 = obj?.address_snippet?.split(',')[0] || obj?.registered_office_address?.address_line_1 || obj?.address?.address_line_1 || '';
        objtoset.city = obj?.registered_office_address?.locality || obj?.address?.locality || '';
        objtoset.post_code = obj?.registered_office_address?.postal_code || obj?.address?.postal_code || '';
        objtoset.country = country || '';

        console.log(objtoset);

        for (const key in objtoset) {
            setValue(key, objtoset[key]);
        }

        const current = new URLSearchParams(Array.from(searchParams.entries()));
        current.set('selectedCompany', obj.company_number);
        if (!current.has('profile') || current.get('profile') !== 'true') {
            current.append('profile', 'true');
        }
        const search = current.toString();
        const query = search ? `?${search}` : '';

        push(`${pathname}${query}`);

        setShowCompanyDetail(true);
    }

    function setfiscal_years(index, v) {
        let arr = [...fiscal_year_range];
        arr.splice(index, 1, v ? new Date(v)?.toISOString() : null);
        if (!v) {
            arr.splice(index, 1);
        }

        setFiscal_year_range(arr);
    }

    const GoBackToStep = () => {
        samecountry = true;
    };

    function setfiscal_years(index, v) {
        let arr = [...fiscal_year_range];

        arr.splice(index, 1, v ? new Date(v)?.toISOString() : null);
        if (!v) {
            arr.splice(index, 1);
        }
        setFiscal_year_range(arr);
    }

    // useEffect(() => {
    //     setFiscal_year_range([starts_on || companyDates?.period_start_on, ends_on || companyDates?.period_end_on]);
    // }, [starts_on, ends_on, companyDates]);

    useEffect(() => {
        const getLocalTimeZone = getFormattedTimeZone();
        setTimeZone(getLocalTimeZone); // Set the timezone in local state
        setValue('time_zone', getLocalTimeZone);
    }, [setValue]);

    const onSubmit = async (data) => {
        let users_session = await loggeduser();
        // data.type = organization?.type;
        // data.business_type = organization?.business_type;
        // data.currency = organization?.currency;
        // data.tenant_id = organization?.tenant_id;
        // data.id = organization?.id;
        // data.name = organization?.name;

        let fisrt_half_org_from_console = JSON.parse(localStorage.getItem(firstHalfOrgData_lc_key));

        delete data.starts_on;
        delete data.ends_on;

        const dates = [...fiscal_year_range];

        if (!dates[0] || !dates[1]) {
            return toast.error('Enter dates please');
        }

        if (dates[0] > dates[1]) {
            return toast.error('Enter a valid starting date!');
        }

        let { dateRange } = checkDateGap(dates);

        data.fiscal_year_range = dateRange;
        if (is_phone_created) {
            data.is_phone_created = true;
        }

        const paramsObject = {};

        const mainobj = Object.assign(data, paramsObject);

        // let bodyObj = { ...mainobj, ...organization };
        let bodyObj = { ...mainobj, ...fisrt_half_org_from_console };

        if (is_importing) {
            delete fisrt_half_org_from_console.tax_registration_date;
            delete fisrt_half_org_from_console.tax_registration_label;
            delete fisrt_half_org_from_console.tax_registration_number;
            delete fisrt_half_org_from_console.tax_scheme;
            delete fisrt_half_org_from_console.tax_status;
            delete fisrt_half_org_from_console.trade_status;
            bodyObj = { ...mainobj, ...fisrt_half_org_from_console };
        }

        bodyObj.userid = users_session?.user?.id;
        bodyObj.username = users_session?.user?.email?.split('@')[0];
        //  bodyObj.userid = '3f13fc08-23ae-4308-8efa-1e8b985e7121'
        //  bodyObj.tenant_id = null

        mutation.mutate({
            url: `${process.env.BACKEND_URL}${create_company_path}`,
            payload: bodyObj,
        });
        return;
    };

    // console.log(companyDates)

    return (
        <div>
            {/* <VerifyOtp state={state} setState={setState} isCheckNumberVerified={isCheckNumberVerified} setisCheckNumberVerified={setisCheckNumberVerified} statePhoneNumber={watch('phone')} /> */}
            <div className="pb-[40px] pt-[30px]">
                {!samecountry || ShowCompanyDetail ? (
                    <div className="">
                        <div>
                            <form onSubmit={handleSubmit(onSubmit)} className="mt-[25px] flex flex-col gap-[20px]">
                                <div className="rounded-lg bg-white p-10 dark:bg-black">
                                    <div className="mb-10">
                                        <h3 className="mt-[25px] text-center text-xl font-[700] text-[#252525] dark:text-dark-light md:text-2xl ">
                                            {isEdit ? 'Welcome Smartbooks' : 'Customize SmartBooks for your business'}
                                        </h3>
                                        <p className="mt-[10px] text-center text-[14px] font-[400] text-[#667085] dark:text-dark-light">
                                            {isEdit ? 'Please review the details below. If everything is correct,' : 'You can always update this later in your settings if needed.'}
                                        </p>
                                    </div>

                                    <div className="w-full lg:w-[70%]">
                                        <div className="mb-4 w-full lg:w-[60%]">
                                            <GlobalDropdown
                                                label={'Select accounting method*'}
                                                name={'book_keeping_method'}
                                                register={register}
                                                errors={errors}
                                                validation={true}
                                                placeholder={'Select book keeping method'}
                                                setValue={setValue}
                                                options={bookkeepingMethod}
                                                defaultValue={bookkeepingMethod[0]}
                                                searching={true}
                                            />
                                        </div>

                                        <div className="my-3 flex w-full items-center justify-between lg:w-[60%] ">
                                            <p className=" text-[12px] text-[#837E86] dark:text-dark-light">Business VAT registered ?</p>
                                            <div>
                                                {/* <label class="switch">
                                                    <input type="checkbox" {...register('tax_status')} />
                                                    <span class="switch_slider"></span>
                                                </label> */}

                                                <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                                    <input
                                                        {...register('tax_status')}
                                                        type="checkbox"
                                                        className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                                    />
                                                    <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                                </label>
                                            </div>
                                            <p className=" text-[10px] text-[#2253FF]">Not sure ?</p>
                                        </div>

                                        {isVatStatus && (
                                            <div className="mb-10">
                                                <div className="grid grid-cols-2 gap-4 ">
                                                    <div>
                                                        <GlobalTextInput
                                                            label={'Tax Registration Label'}
                                                            name={'tax_registration_label'}
                                                            register={register}
                                                            validation={false}
                                                            errors={errors}
                                                            placeholder={'VAT'}
                                                            isFullWidth={true}
                                                        />
                                                    </div>

                                                    <div>
                                                        <GlobalTextInput
                                                            label={'Tax Registration Number*'}
                                                            name={'tax_registration_number'}
                                                            register={register}
                                                            validation={isVatStatus ? true : false}
                                                            errors={errors}
                                                            placeholder={'Enter VAT Registration Number'}
                                                            isFullWidth={true}
                                                        />
                                                    </div>

                                                    <div>
                                                        <GlobalTextInput
                                                            label={'Tax Registration Date*'}
                                                            name={'tax_registration_date'}
                                                            register={register}
                                                            validation={isVatStatus ? true : false}
                                                            errors={errors}
                                                            placeholder={'Last Name'}
                                                            isFullWidth={true}
                                                            type={'date'}
                                                        />
                                                    </div>

                                                    <div>
                                                        <GlobalDropdown
                                                            label={'Tax Scheme*'}
                                                            name={'tax_scheme'}
                                                            register={register}
                                                            errors={errors}
                                                            validation={isVatStatus ? true : false}
                                                            placeholder={'Select time zone'}
                                                            setValue={setValue}
                                                            options={vatSchemeDropDown}
                                                            searching={true}
                                                        />
                                                    </div>
                                                </div>

                                                <div className="mt-5 flex items-center gap-3 ">
                                                    <p className="text-xs">I import / export goods and services from outside United Kingdom.</p>
                                                    {/* 
                                                    <label className="org-switch">
                                                        <input type="checkbox" id="trade_status" {...register('trade_status')} />
                                                        <span className="org-slider"></span>
                                                    </label> */}

                                                    <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                                        <input
                                                            id="trade_status"
                                                            {...register('trade_status')}
                                                            type="checkbox"
                                                            className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                                        />
                                                        <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                                    </label>
                                                </div>
                                            </div>
                                        )}

                                        {/* ------------------------------------------------------------------------------------------------------------- */}

                                        <p className="text-md font-semibold dark:text-dark-light">Company Accounting Year?*</p>
                                        <div className="my-4 flex   w-full items-center  gap-5 lg:w-[80%]">
                                            <p className=" text-[10px] text-[#837E86] dark:text-dark-light ">Change Financial year</p>
                                            <div>
                                                {/* <label className="org-switch m-0">
                                                    <input type="checkbox" checked={isFiscalEdit} onChange={(e) => setIsFiscalEdit(e.target.checked)} />
                                                    <span className="org-slider"></span>
                                                </label> */}
                                                <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                                        checked={isFiscalEdit}
                                                        onChange={(e) => setIsFiscalEdit(e.target.checked)}
                                                    />
                                                    <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                                </label>
                                            </div>
                                            <p className=" text-[10px] text-[#4361EE]">Need help answering this?</p>
                                        </div>
                                        <div className="mb-4 grid grid-cols-2 gap-4">
                                            <div>
                                                <GlobalTextInput
                                                    label={'Starts on'}
                                                    name={'starts_on'}
                                                    register={register}
                                                    validation={false}
                                                    errors={errors}
                                                    type={'date'}
                                                    disabled={!isFiscalEdit}
                                                    placeholder={'VAT'}
                                                    isFullWidth={true}
                                                />
                                            </div>

                                            <div>
                                                <GlobalTextInput
                                                    label={'When does fiscal years ends?*'}
                                                    name={'ends_on'}
                                                    register={register}
                                                    validation={false}
                                                    type={'date'}
                                                    disabled={!isFiscalEdit}
                                                    errors={errors}
                                                    placeholder={'Enter VAT Registration Number'}
                                                    isFullWidth={true}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* vat check box */}

                                <div className="flex items-center justify-between gap-3">
                                    <TransparentBtn
                                        text={'Go Back'}
                                        type={'button'}
                                        onClick={() => {
                                            start_routing('', 'back');
                                        }}
                                    />

                                    <Dynamic_btn loading={mutation.isPending} disabled={mutation.isPending} text={`${isEdit ? 'Continue' : 'Smartbooks'} `} type={'submit'} />
                                </div>
                            </form>
                        </div>
                    </div>
                ) : (
                    <></>
                )}
            </div>
        </div>
    );
}
