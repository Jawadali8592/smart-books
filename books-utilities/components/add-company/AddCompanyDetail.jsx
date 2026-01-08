'use client';
import React, { useEffect, useState, useCallback, useMemo, useTransition } from 'react';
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
import getcompany_officers from '@/books-utilities/utils/actions/get_company_officers';
import { useMutation } from '@tanstack/react-query';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
// import { create_company_path } from '@/books-utilities/utils/paths/Backend_paths';
import { add_company_fn } from '@/books-utilities/utils/All_apis/APIS';
import SelectCountry from '../../../components/global/SelectCountry';
import { businessDuration, businessNeeds, c_types, softwarePlatforms, team_size, team_sizes, user_roles, OrgDemotypes } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import GlobalDropdown_advance from '../../../components/global/GlobalDropdown_advance';
import getFormattedTimeZone from '@/books-utilities/utils/actions/CurrentTimeZone';

import get_company_dates from '@/books-utilities/utils/actions/get_company_dates';
import IndustryAutoSelectDropdown from './IndustryAutoSelectDropdown';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import Currency_dropdown_rhf from '../global/Currency_dropdown_rhf';
import { getUserTenants } from '@/console-utilities/hooks/get_tenant';
import { add_organization } from '@/console-utilities/utils/URLS/BackendEndPoints';
import { company_house_api_path, generate_otp, track_user_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import Dynamic_btn from '../global/Dynamic_btn';
import IconSearch from '@/components/icon/icon-search';
import { firstHalfOrgData_lc_key } from '@/books-utilities/utils/react_query_keys/All_local_storage_keys';
import { create_books_orgs_page_path } from '@/books-utilities/links/ALL_links';
import custom_router_hook from '@/books-utilities/context/custom_router';
import StepCountsCreateOrg from './StepCountsCreateOrg';
import CreateManuallyLink from './CreateManuallyLink';
import GettingReadyAccount from '../global/msg_components/GettingReadyAccount';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import { infocontactsvg } from './SvgsAddcompany';
import Global_date_input from '@/components/global/Global_date_input';
import { fetchTimeZones } from '@/books-utilities/utils/helper_functions/IpFunctions/timeZones';
import CountriesData from '@/books-utilities/utils/actions/countries_list';
import { checkOrgExistinConsole } from '@/books-utilities/utils/actions/consoleApis/ConsoleApis';
import AddSmartbooksDetails from './AddSmartbooksDetails';

export default function AddCompanyDetail({ step, samecountry, consoleorg, isCreateBooksOrg, missingformstep, user_session }) {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [timeZone, setTimeZone] = useState('');
    const [loading, setLoading] = useState(false);
    const [verifyNumberloading, setVerifyNumberLoading] = useState(false);
    const [companiesdata, setCompaniesdata] = useState([]);
    const [showCompanies, setShowCompanies] = useState(false);
    const [companiesToShow, setCompaniesToShow] = useState(0);
    const [ShowActiveCompanies, setShowActiveCompanies] = useState(true);
    const [selectCompany, setSelectCompany] = useState(null);
    const [state, setState] = useState(false);
    const companyID = searchParams.get('selectedCompany');
    const [isCheckNumberVerified, setisCheckNumberVerified] = useState(true);
    const [ShowCompanyDetail, setShowCompanyDetail] = useState(false);
    const [companynumbererrors, setcompanynumbererrors] = useState(false);
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    const [countryDetail, setcountryDetail] = useState(null);

    const [isFiscalEdit, setIsFiscalEdit] = useState(false);
    const [firstYear, setfirstYear] = useState(false);
    const [fiscalYear, setfiscalYear] = useState(false);
    const [FiscalError, setFiscalError] = useState(false);

    const OrganistionType = searchParams.get('type');
    const BussinessType = searchParams.get('business_type');
    const consoleOrgId = searchParams.get('console_org_id');
    var country = searchParams.get('country');

    let showfirstform = step >= 2 ? false : true;
    let isEdit = step >= 3 ? true : false;

    const [companyDates, setCompanyDates] = useState({});

    const { push, replace, back } = useRouter();
    const { page_loading, start_routing } = custom_router_hook();
    const [getSingleCompanydatafromCompanyHouseLoading, startTransition] = useTransition();

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        setError,
        clearErrors,
        getValues,
        reset,
        formState: { errors },
    } = useForm();
    let user_role_field = 'user_role';
    let start_demo_field = 'start_demo';
    let team_size_field = 'team_size';
    let purpose_field = 'purpose';
    let user_tools_field = 'user_tools';
    let acknowleged_by_field = 'acknowleged_by';
    let business_experience_field = 'business_experience';
    let industry_field = 'industry';
    let primaryContact_field = 'primary_contact';

    let selected_country = watch('country');
    let selected_reg_no = watch('reg_no');
    let selected_start_demo = watch(start_demo_field);
    let selected_user_role = watch(user_role_field);
    let selected_team_size = watch(team_size_field);
    let selected_purpose = watch(purpose_field);
    let selected_user_tools = watch(user_tools_field);
    let selected_business_experience = watch(business_experience_field);
    let selected_acknowleged_by = watch(acknowleged_by_field);
    let phoneNumber = watch('phone');
    let selected_industries = watch(industry_field);
    let selected_primaryContacts = watch(primaryContact_field);
    let first_name_field = watch('first_name');
    let last_name_field = watch('last_name');

    const [industries_to_pass, setIndustries_to_pass] = useState([]);
    const [gettingready, setGettingready] = useState(false);
    const [officers_name, setOfficers_name] = useState([]);

    // functions /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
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

    useEffect(() => {
        let n = selected_primaryContacts;
        if (n) {
            let name = n?.split(',');

            let firstname = name[1] || '';
            let lastname = name[0] || '';
            if (firstname && lastname) {
                setValue('first_name', firstname);
                setValue('last_name', lastname);
            }
        }
    }, [selected_primaryContacts]);

    //  set org data from company house in the form
    async function getSingleCompanydatafromCompanyHouse(obj) {
        startTransition(async () => {
        try {
            // throw new Error('oops')
             const existInConsole = await checkOrgExistinConsole({ reg_no: obj?.company_number });

            if (existInConsole?.isExist) {
                toast.error('Company number of this organisation already exist');
                return;
            }

            let objtoset = {};
            objtoset.name = obj?.company_name || obj?.title || '';
            objtoset.reg_no = obj?.company_number || '';
            objtoset.address_1 = obj?.address_snippet?.split(',')[0] || obj?.registered_office_address?.address_line_1 || obj?.address?.address_line_1 || '';
            objtoset.city = obj?.registered_office_address?.locality || obj?.address?.locality || '';
            objtoset.post_code = obj?.registered_office_address?.postal_code || obj?.address?.postal_code || '';
            objtoset.country = country || '';

            // console.log(objtoset);

            for (const key in objtoset) {
                setValue(key, objtoset[key]);
            }

            await fetchCompanyOfficers(obj.company_number);
            const current = new URLSearchParams(Array.from(searchParams.entries()));
            current.set('selectedCompany', obj.company_number);
            if (!current.has('profile') || current.get('profile') !== 'true') {
                current.append('profile', 'true');
            }
            const search = current.toString();
            const query = search ? `?${search}` : '';

            push(`${pathname}${query}`);

            setShowCompanyDetail(true);
            
        } catch (error) {
            console.log(error)
            return 
        }
           
        });
    }

    const fetchCompanyOfficers = async (company_number) => {
        try {
            if (!company_number) return;

            let officers = await getcompany_officers(company_number);
            let dates = await get_company_dates({ companyNumber: company_number });
            // if (officers === 404) {
            //     return;
            // }
            if (dates) {
                setCompanyDates(dates);
            }
            // console.log(officers);
            if (officers?.length > 0) {
                let names = officers?.map((obj) => obj?.name);
                setOfficers_name(names);
            }
        } catch (error) {
            console.log(error.message);
            return null;
        }
    };

    const checkNumberverification = async () => {
        setState(true);
        // if (!isCheckNumberVerified) {
        //     await sendOtp();
        // }
    };

    useEffect(() => {
        if (consoleorg && missingformstep) {
            Object.entries(consoleorg).forEach(([key, value]) => setValue(key, value));
            if (consoleorg.industry) {
                if (Array.isArray(consoleorg.industry) && consoleorg.industry?.length > 0) {
                    let siccode = consoleorg.industry;
                    setCompanyDates({ ...companyDates, sic_code: siccode });
                } else if (typeof consoleorg.industry == 'string' && consoleorg.industry) {
                    let siccode = consoleorg.industry;
                    setCompanyDates({ ...companyDates, sic_code: [siccode] });
                }
            }
            return;
        }

        if (consoleorg && isCreateBooksOrg) {
            // setisCheckNumberVerified(true);
            // Set all values dynamically

            Object.entries(consoleorg).forEach(([key, value]) => setValue(key, value));
            if (consoleorg.industry) {
                if (Array.isArray(consoleorg.industry) && consoleorg.industry?.length > 0) {
                    let siccode = consoleorg.industry;
                    setCompanyDates({ ...companyDates, sic_code: siccode });
                } else if (typeof consoleorg.industry == 'string' && consoleorg.industry) {
                    let siccode = consoleorg.industry;
                    setCompanyDates({ ...companyDates, sic_code: [siccode] });
                }
            }
        }
        if (!consoleorg && !isCreateBooksOrg && !missingformstep) {
            let phone = user_session?.user?.phone || '';
            if (phone) {
                setValue('phone', phone);
            }
        }
    }, [consoleorg, isCreateBooksOrg]);

    useEffect(() => {
        if (country) {
            setValue('country', country);
        }

        if (BussinessType) {
            setValue('business_type', BussinessType);
            setcountryDetail(country);
        }
        getCurrentcountryCurrency();
    }, [country, BussinessType, setValue]);

    const getCurrentcountryCurrency = async () => {
        const countryData = await CountriesData();
        const currentCountryData = countryData.find((obj) => {
            if (obj.code == country) {
                return obj;
            }
        });
        setValue('currency', currentCountryData?.currency);
    };

    useEffect(() => {
        const getLocalTimeZone = getFormattedTimeZone();
        setTimeZone(getLocalTimeZone); // Set the timezone in local state
        setValue('time_zone', getLocalTimeZone);
    }, [setValue]);

    useEffect(() => {
        if (isCheckNumberVerified) {
            clearErrors('phone');
        }
    }, [isCheckNumberVerified]);

    const onCountryChange = (val) => {
        current.set('country', val.code);
        const search = current.toString();
        const query = search ? `?${search}` : '';
        push(`${pathname}${query}`);
    };

    // submit ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => add_company_fn({ url, payload }),
        onError: (error, variables, context) => {
            toast.error(`something went wrong.`);

            console.log(error.message);
        },
        onSuccess: async (data, variables, context) => {
            // console.log(data);
            await revalidate();
            replace(`/${data?.payload?.id}/org/create`);
            toast.success(`Your Company is created hang on...`);

            // push(`${pathname}?gettingready=true`);
            // setGettingready(true);

            // if (data?.payload?.tenant?.is_subdomain) {
            //     await revalidate();
            //     // replace(`/${data?.payload?.id}/home`);
            //     replace(`/`);
            // } else {

            // push(pathname + `?step=4&org_id=${data?.payload?.id}&company_name=${data?.payload?.name}`);

            // }
        },
    });

    const track_form = async (formdata) => {
        // let users_session = await loggeduser();
        // let obj = {};
        // obj.user_id = users_session?.user?.id;
        // obj.username = users_session?.user?.email?.split('@')[0];
        // obj.form_data = formdata ? JSON.stringify(formdata) : null;
        // let path = pathname + '?' + searchParams;
        // let newpath = path.replaceAll('&missingformstep=true', '');
        // obj.form_path = newpath;
        // // console.log(obj);
        // mutation_for_tracking_form.mutate({
        //     url: `${process.env.BACKEND_URL}${track_user_api_path}`,
        //     payload: obj,
        // });
    };

    const mutation_for_tracking_form = useMutation({
        mutationFn: () => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            // console.log('data_tracked');
        },
    });

    const onSubmit = async (data) => {

        // console.log(data)
        // return
        if (showfirstform) {
            if (!isCreateBooksOrg) {
                setLoading(true);
                const responseData = await checkOrgExistinConsole({ reg_no: data.reg_no });
                if (responseData?.isExist) {
                    setLoading(false);
                    toast.error('Company number of this organisation already exist');
                    return;
                }
                setLoading(false);
            }
            // await track_form(data);
            current.set('step', '2');
            const search = current.toString();
            const query = search ? `?${search}` : '';
            push(`${pathname}${query}`);
            // setShowfirstform(false);
            return;
        }
        // console.log(data)

        data.type = OrganistionType;
        data.business_type = BussinessType;
        data.type = 'real';

        if (isCreateBooksOrg) {
            data.type = consoleorg?.type;
            data.business_type = consoleorg?.business_type;
            data.type = consoleorg?.business_type;
        }
        // data.currency = watch('currency')
        delete data.starts_on;
        delete data.ends_on;

        if (!isCheckNumberVerified) {
            setError('phone', {
                type: 'manual',
                message: 'Verify Phone Number',
            });
            return toast.error('Please verify your phone number');
        }

        if (!isEdit) {
            await track_form(data);
            current.set('step', '3');
            const search = current.toString();
            const query = search ? `?${search}` : '';
            push(`${pathname}${query}`);
            // setIsEdit(true);
            return;
        } else {
            let users_session = await loggeduser();

            const paramsObject = {};

            try {
                const tenantId = await getUserTenants();

                if (tenantId?.id) {
                    data.tenant_id = tenantId?.id;
                }
            } catch (error) {
                console.log(error);
            }

            paramsObject.userid = users_session?.user?.id;
            paramsObject.email = users_session?.user?.email;
            paramsObject.phone = users_session?.user?.phone;

            const mainobj = Object.assign(data, paramsObject);

            await track_form(mainobj);

            // push(`${pathname}?gettingready=true`);
            setGettingready(true);
            localStorage.setItem(firstHalfOrgData_lc_key, JSON.stringify(mainobj));

            if (isCreateBooksOrg) {
                current.set('step', '4');
                current.set('import', 'true');
                const search = current.toString();
                const query = search ? `?${search}` : '';
                push(`${pathname}${query}`);
            } else {
                current.set('step', '4');
                const search = current.toString();
                const query = search ? `?${search}` : '';
                push(`${pathname}${query}`);
            }
            setGettingready(false);
        }
    };

    const GoBackToStep = () => {
        samecountry = true;
    };

    if (gettingready) {
        return <GettingReadyAccount />;
    }

    // console.log(watch(user_role_field))
    return (
        <>
            {step == 4 ? (
                <>
                    <AddSmartbooksDetails organization={null} />
                </>
            ) : (
                <>
                    <>
                        {/* <VerifyOtp
                            state={state}
                            setState={setState}
                            isCheckNumberVerified={isCheckNumberVerified}
                            setisCheckNumberVerified={setisCheckNumberVerified}
                            statePhoneNumber={watch('phone')}
                        /> */}
                    </>

                    <div className="pb-[40px] pt-[30px]">
                        {!samecountry || ShowCompanyDetail ? (
                            <div className="rounded-lg  ">
                                <div className="">
                                    <form onSubmit={handleSubmit(onSubmit)} className="mt-[25px] flex flex-col gap-[20px] ">
                                        {/* company  */}

                                        <div className="rounded-md bg-white p-5 shadow-md dark:bg-black md:p-10">
                                            {/* steps */}
                                            <StepCountsCreateOrg />
                                            {/* steps */}

                                            {/* headings  */}
                                            <div className="mx-auto mb-5 w-[60%] md:w-[90%] ">
                                                <h3 className="mt-8 text-center text-[24px] dark:text-dark-light font-[600] text-[#252525] md:text-3xl ">
                                                    {isEdit
                                                        ? 'Final Review Step'
                                                        : `${step == 2 ? 'Please provide additional information' : `${BussinessType == 'lc' ? 'Let’s Get Started!' : 'Enter your business details'}`}`}
                                                </h3>

                                                <p className="mt-[10px] text-center text-[14px] dark:text-dark-light font-[400] text-[#667085]">
                                                    {isEdit
                                                        ? 'Take a moment to review the details you have provided.'
                                                        : `${
                                                              BussinessType == 'lc'
                                                                  ? "We've pre-filled the available details. Review the information and continue to add additional details to personalize (App Name) for your company’s unique needs."
                                                                  : 'You can always update this later in your settings if needed.'
                                                          }`}
                                                </p>
                                            </div>
                                            {/* headings  */}

                                            <div className=" h-[500px]  overflow-y-auto rounded border dark:border-dark p-5 md:p-8">
                                                {showfirstform || isEdit ? (
                                                    <>
                                                        <h2 className="my-3 text-lg text-light_grey dark:text-dark-light">Business Details</h2>
                                                        <div className="grid-col-1 mb-3 grid gap-3 lg:grid-cols-2">
                                                            {/* --------------- done ---------------------- */}
                                                            <GlobalTextInput
                                                                label={BussinessType == 'lc' ? 'Company Name' : 'Business Name'}
                                                                name={'name'}
                                                                register={register}
                                                                errors={errors}
                                                                // errormsg={'Bussiness trading name is required'}
                                                                placeholder={'Enter business trading name...'}
                                                                validation={true}
                                                                isFullWidth={true}
                                                            />

                                                            {/* --------------- done ---------------------- */}
                                                            <GlobalTextInput
                                                                label={BussinessType != 'lc' ? 'Registration No' : 'Company number'}
                                                                name={'reg_no'}
                                                                register={register}
                                                                validation={true}
                                                                errors={errors}
                                                                placeholder={'Enter Company number...'}
                                                                isFullWidth={true}
                                                                disabled={isCreateBooksOrg ? true : false}
                                                            />
                                                            {BussinessType != 'lc' && (
                                                                <>
                                                                    <>
                                                                        <Global_date_input
                                                                            errors={errors}
                                                                            label={`${BussinessType == ('charity' || 'llp') ? 'Date incorporated' : 'Date business started'}`}
                                                                            name={'org_dob'}
                                                                            defaultValue={null}
                                                                            register={register}
                                                                            validation={BussinessType != 'lc' ? true : false}
                                                                            type={'date'}
                                                                        />
                                                                    </>
                                                                </>
                                                            )}
                                                        </div>

                                                        {/* --------------- done ---------------------- */}
                                                        {/* industry */}
                                                        <div className="mb-3 w-full ">
                                                            <IndustryAutoSelectDropdown
                                                                register={register}
                                                                setValue={setValue}
                                                                errors={errors}
                                                                sicCode={selected_industries}
                                                                sic_codes_from_company_house={companyDates?.sic_code}
                                                                name={industry_field}
                                                                label={'Industry'}
                                                            />
                                                        </div>

                                                        {/* --------------- done ---------------------- */}
                                                        {/* address  */}

                                                        <div className="grid-col-1 mb-3 grid gap-5 lg:grid-cols-6 ">
                                                            <div className="col-span-1 lg:col-span-3">
                                                                <GlobalTextInput
                                                                    label={'Address line 1'}
                                                                    name={'address_1'}
                                                                    register={register}
                                                                    validation={true}
                                                                    errors={errors}
                                                                    placeholder={'Enter Address line 1...'}
                                                                />
                                                            </div>
                                                            {/* --------------- done ---------------------- */}

                                                            <div className="col-span-1 lg:col-span-3">
                                                                <GlobalTextInput
                                                                    label={'Address line 2'}
                                                                    name={'address_2'}
                                                                    register={register}
                                                                    validation={false}
                                                                    errors={errors}
                                                                    placeholder={'Enter Address line 2...'}
                                                                />
                                                            </div>
                                                        </div>

                                                        {/* --------------- done ---------------------- */}
                                                        {/* City address and post code  */}
                                                        <div className="mb-3 mt-5 grid grid-cols-1 items-center gap-5 lg:grid-cols-4 ">
                                                            <GlobalTextInput label={'City'} name={'city'} errors={errors} validation={true} register={register} placeholder={'Enter city name...'} />

                                                            {/* --------------- done ---------------------- */}
                                                            <GlobalTextInput
                                                                label={'Post code'}
                                                                name={'post_code'}
                                                                register={register}
                                                                errors={errors}
                                                                validation={false}
                                                                placeholder={'Enter post code...'}
                                                            />

                                                            {/* --------------- done ---------------------- */}

                                                            <div className="col-span-1 lg:col-span-2">
                                                                <SelectCountry label={'Country'} icon={DropDownDownArrow} defaultCountryCode={selected_country} setcountryDetail={onCountryChange} />
                                                            </div>
                                                        </div>
                                                    </>
                                                ) : null}

                                                {/* <hr /> */}

                                                {!showfirstform || isEdit ? (
                                                    <>
                                                        <h2 className="my-3 text-lg dark:text-dark-light">Additonal info</h2>

                                                        {/* --------------- pending ---------------------- */}
                                                        <div className="mb-5 w-full lg:w-[430px] ">
                                                            <div className="flex items-center gap-1">
                                                                <label className="text-[14px] font-[600px] dark:text-dark-light">Primary Contact</label>

                                                                <div className="-mt-1">{infocontactsvg}</div>
                                                            </div>
                                                            <GlobalDropdown
                                                                name={'primary_contact'}
                                                                register={register}
                                                                getValues={getValues}
                                                                errors={errors}
                                                                placeholder={'Officers of selected company'}
                                                                setValue={setValue}
                                                                defaultValue={officers_name[0]}
                                                                options={officers_name}
                                                                searching={true}
                                                            />
                                                        </div>

                                                        {/* --------------- done ---------------------- */}
                                                        {/* name title and last name */}
                                                        <div className="mb-5 grid grid-cols-1 items-center gap-4  lg:grid-cols-3 ">
                                                            <div className="col-span-1">
                                                                <GlobalDropdown
                                                                    label={'Title'}
                                                                    name={'title'}
                                                                    register={register}
                                                                    errors={errors}
                                                                    validation={true}
                                                                    placeholder={'Title'}
                                                                    setValue={setValue}
                                                                    options={['Mrs', 'Mr']}
                                                                    defaultValue={'Mr'}
                                                                    searching={false}
                                                                />
                                                            </div>

                                                            {/* --------------- done ---------------------- */}
                                                            <div className="col-span-1 ">
                                                                <GlobalTextInput
                                                                    label={'First Name(s)*'}
                                                                    name={'first_name'}
                                                                    register={register}
                                                                    validation={true}
                                                                    errors={errors}
                                                                    placeholder={'First Name'}
                                                                    isFullWidth={true}
                                                                />
                                                            </div>

                                                            {/* --------------- done ---------------------- */}
                                                            <div className="col-span-1">
                                                                <GlobalTextInput
                                                                    label={'Last Name*'}
                                                                    name={'last_name'}
                                                                    register={register}
                                                                    validation={true}
                                                                    errors={errors}
                                                                    placeholder={'Last Name'}
                                                                    isFullWidth={true}
                                                                />
                                                            </div>
                                                        </div>

                                                        {/* phone verification div */}
                                                        <div className="my-6 mb-3 grid grid-cols-1 items-center gap-4 lg:grid-cols-3 ">
                                                            <div className="relative ">
                                                                {verifyNumberloading ? (
                                                                    <>
                                                                        <WheelLoaderIcon className="absolute right-2 top-0.5 block h-4 w-4" />
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <span
                                                                            onClick={() => !isCheckNumberVerified && checkNumberverification()}
                                                                            className={`absolute right-2 top-0.5 block   text-xs ${
                                                                                isCheckNumberVerified ? 'cursor-not-allowed text-[#008A00]' : 'cursor-pointer text-[#2253FF]'
                                                                            }`}
                                                                        >
                                                                            {isCheckNumberVerified ? 'Verified' : 'Verify'}
                                                                        </span>
                                                                    </>
                                                                )}
                                                                {/* --------------- done ---------------------- */}

                                                                <ReactPhoneInput
                                                                    label={'Phone*'}
                                                                    label_style={'text-[14px] dark:text-dark-light '}
                                                                    name={'phone'}
                                                                    errors={errors}
                                                                    register={register}
                                                                    watch={watch}
                                                                    // disabled={isCheckNumberVerified ? true : false}
                                                                    setValue={setValue}
                                                                    validation={true}
                                                                    className={''}
                                                                    placeholder={'Enter Phone Number*'}
                                                                />
                                                            </div>
                                                            {/* --------------- done ---------------------- */}
                                                            <GlobalTextInput
                                                                label={'Business Email Address'}
                                                                name={'business_email'}
                                                                register={register}
                                                                defaultValue={user_session?.user?.email || ''}
                                                                validation={false}
                                                                errors={errors}
                                                                placeholder={'Enter Business Email'}
                                                                isFullWidth={true}
                                                            />
                                                            <GlobalTextInput
                                                                label={'Company website'}
                                                                name={'business_website'}
                                                                register={register}
                                                                validation={false}
                                                                errors={errors}
                                                                placeholder={'Enter Business Email'}
                                                                isFullWidth={true}
                                                            />
                                                        </div>

                                                        {/* --------------- done ---------------------- */}

                                                        <div className=" my-6 mb-3 grid grid-cols-1 items-center gap-4 lg:grid-cols-1 ">
                                                            <div>
                                                                <GlobalDropdown
                                                                    label={'Time zone'}
                                                                    name={'time_zone'}
                                                                    register={register}
                                                                    errors={errors}
                                                                    validation={true}
                                                                    placeholder={'Select time zone'}
                                                                    setValue={setValue}
                                                                    options={fetchTimeZones('label')}
                                                                    defaultValue={timeZone}
                                                                    searching={true}
                                                                />
                                                            </div>
                                                        </div>
                                                        {/* time zone */}
                                                        <div className=" my-6 mb-3 grid grid-cols-1 items-center gap-4 lg:grid-cols-2 ">
                                                            <div>
                                                                <GlobalDropdown
                                                                    label={'Preferred Language'}
                                                                    name={'languages'}
                                                                    register={register}
                                                                    errors={errors}
                                                                    validation={false}
                                                                    placeholder={'English'}
                                                                    setValue={setValue}
                                                                    options={Languages}
                                                                    defaultValue={Languages[0]}
                                                                    searching={true}
                                                                />
                                                            </div>

                                                            <div>
                                                                <span className="mb-3 block w-full text-xs dark:text-dark-light text-slate-500">Base currency</span>
                                                                <Currency_dropdown_rhf
                                                                    searching={true}
                                                                    register={register}
                                                                    name={'currency'}
                                                                    validation={true}
                                                                    errors={errors}
                                                                    setValue={setValue}
                                                                    watch={watch}
                                                                    // defaultValue={'GBP'}
                                                                    input={false}
                                                                    placeholder={'GBP'}
                                                                    isSimpleInput={true}
                                                                />
                                                            </div>
                                                        </div>
                                                        {/* Free demo  */}
                                                        <div>
                                                            <h2 className=" my-6 text-lg font-bold dark:text-dark-light">Would you like a free demo or onboarding support?</h2>
                                                            <div className="mb-3 flex flex-1 flex-wrap gap-4 ">
                                                                {OrgDemotypes?.map((role) => (
                                                                    <label
                                                                        key={role.key}
                                                                        className={`cursor-pointer rounded border dark:text-dark-light px-4 py-2  ${
                                                                            selected_start_demo == role.key
                                                                                ? 'border border-[#4361EE]   text-[#4361EE] transition-all duration-500'
                                                                                : 'text-gray-500  hover:border-primary hover:text-primary'
                                                                        }`}
                                                                    >
                                                                        <input
                                                                            type="radio"
                                                                            defaultChecked={selected_user_role == role.key ? true : false}
                                                                            value={role.key}
                                                                            {...register(user_role_field, { required: false })}
                                                                            className="hidden"
                                                                        />
                                                                        <span
                                                                            onClick={() => {
                                                                                setValue(start_demo_field, role.key);
                                                                            }}
                                                                        >
                                                                            {role.title}
                                                                        </span>
                                                                    </label>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </>
                                                ) : null}
                                            </div>
                                            <div className="flex justify-center">
                                                <CreateManuallyLink />
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between gap-3">
                                            <TransparentBtn
                                                text={'Back'}
                                                type={'button'}
                                                onClick={() => {
                                                    start_routing('', 'back');
                                                }}
                                            />
                                            <Dynamic_btn
                                                loading={mutation.isPending || mutation_for_tracking_form.isPending || loading}
                                                disabled={mutation.isPending || mutation_for_tracking_form.isPending || loading}
                                                text={isEdit ? 'Confirm & Create Organization' : `${!showfirstform ? 'Review & Confirm' : 'Next'}`}
                                                type={'submit'}
                                            />
                                            {/* {mutation.isPending ? <Loader /> : <Bluebtn text={`${isEdit ? 'Confirm & Create Organization' : 'Review & Confirm'} `} type={'submit'} />} */}
                                        </div>
                                    </form>
                                </div>
                            </div>
                        ) : (
                            // search company from comapny house
                            <div className="bg-white p-5 dark:bg-black md:p-10">
                                {/* steps */}
                                <div className="my-10">
                                    <StepCountsCreateOrg />
                                </div>
                                {/* steps */}

                                <h3 className="text-center text-[24px] font-[600] text-[#252525] md:text-[20px]">{showCompanies ? "Here's what we found" : 'Search for your company'}</h3>
                                <p className="mt-[20px] text-center text-[14px] font-[400] text-[#667085]">
                                    {showCompanies
                                        ? 'Here’s the company information pulled from Companies House records.'
                                        : ' Enter your company number or name, and we’ll import the details directly from Companies House.'}
                                </p>
                                <form onSubmit={CompanySelected} className="mt-10 rounded-[6px] border  border-slate-300 px-10 pt-10">
                                    <div className=" mx-auto max-w-[650px] 2xl:max-w-[600px]">
                                        <label className="mb-3 block text-[14px] font-[400] ">Import company from Companies House</label>
                                        <div className="flex  flex-col items-start   gap-[10px] md:flex-row md:items-center ">
                                            <input
                                                type="text"
                                                className="form-input"
                                                placeholder="XXXXXX"
                                                value={selectCompany}
                                                onChange={(e) => {
                                                    setSelectCompany(e.target.value);
                                                }}
                                            />
                                            {companynumbererrors && <span className="text-[12px] text-red-500 ">Please add company number or name...</span>}

                                            <div className="md:w-[40%]">
                                                <Dynamic_btn
                                                    loading={loading}
                                                    disabled={loading}
                                                    text={'Get Company Info'}
                                                    type={'submit'}
                                                    icon={<IconSearch className="h-4 w-4 flex-shrink-0" />}
                                                    className={'btn btn-outline-primary gap-2 text-nowrap text-[12px]'}
                                                />
                                            </div>
                                        </div>

                                        {getSingleCompanydatafromCompanyHouseLoading ? (
                                            <>
                                                <div className="mt-5 flex justify-center">
                                                    <WheelLoaderIcon />
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                {selectCompany && showCompanies ? (
                                                    <>
                                                        {' '}
                                                        <div className="my-4 flex items-center justify-between">
                                                            <p>
                                                                Search results for <b>{selectCompany}</b>
                                                            </p>
                                                            <span className="flex items-center gap-3">
                                                                <span className=" text-sm"> Active Only</span>
                                                                <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                                                    <input
                                                                        type="checkbox"
                                                                        className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                                                        checked={ShowActiveCompanies}
                                                                        onChange={() => {
                                                                            setShowActiveCompanies(!ShowActiveCompanies);
                                                                        }}
                                                                    />
                                                                    <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                                                    {/* <span className="switch_slider"></span> */}
                                                                </label>
                                                            </span>
                                                        </div>
                                                    </>
                                                ) : null}

                                                {showCompanies && (
                                                    <div className="mt-[15px]  grid cursor-pointer grid-cols-1 gap-[10px] md:grid-cols-2">
                                                        {companiesdata?.slice(0, companiesToShow)?.map((comp, index) => {
                                                            if (ShowActiveCompanies && comp?.company_status == 'active') {
                                                                return (
                                                                    <>
                                                                        <div
                                                                            key={index}
                                                                            onClick={() => {
                                                                                getSingleCompanydatafromCompanyHouse(comp);
                                                                            }}
                                                                            className="group flex flex-col gap-[8px] rounded-[8px]  border border-slate-300 p-[15px] text-[12px] font-[400] text-[#252525] hover:border-primary dark:text-dark-light"
                                                                        >
                                                                            <span className="group-hover:text-primary">{comp?.company_number}</span>
                                                                            <span className="text-xs font-[700] group-hover:text-primary">
                                                                                {comp?.company_name || comp?.title || 'No name found...'}{' '}
                                                                            </span>
                                                                            <span className="group-hover:text-primary">
                                                                                {comp?.registered_office_address?.locality || comp?.address?.locality || ''}
                                                                            </span>
                                                                        </div>
                                                                    </>
                                                                );
                                                            } else if (!ShowActiveCompanies) {
                                                                return (
                                                                    <>
                                                                        <div
                                                                            key={index}
                                                                            onClick={() => {
                                                                                getSingleCompanydatafromCompanyHouse(comp);
                                                                            }}
                                                                            className="group flex  flex-col gap-[8px] rounded-[8px]  border border-slate-300 p-[15px] text-[12px] font-[400] text-[#252525] hover:border-primary dark:text-dark-light"
                                                                        >
                                                                            <span className="group-hover:text-primary">{comp?.company_number}</span>
                                                                            <span className="text-xs font-[700] group-hover:text-primary">
                                                                                {comp?.company_name || comp?.title || 'No name found...'}{' '}
                                                                            </span>
                                                                            <span className="group-hover:text-primary">
                                                                                {comp?.registered_office_address?.locality || comp?.address?.locality || ''}
                                                                            </span>
                                                                        </div>
                                                                    </>
                                                                );
                                                            }
                                                        })}
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>

                                    <div className={`${showCompanies ? 'mt-[25px]' : 'mt-[50px]'} ml-8 flex items-center justify-between pb-4`}>
                                        {showCompanies && companiesToShow < companiesdata.length && (
                                            <button
                                                onClick={() => setCompaniesToShow(companiesdata.length)} // Show all companies when clicked
                                                className="btn btn-primary w-fit"
                                            >
                                                <span>Show more</span>
                                            </button>
                                        )}
                                    </div>
                                </form>

                                <div className="flex justify-center">
                                    <CreateManuallyLink />
                                </div>
                            </div>
                        )}
                    </div>
                </>
            )}
        </>
    );
}
