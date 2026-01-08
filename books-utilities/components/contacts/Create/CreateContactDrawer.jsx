'use client';
import { cross_red_svg, DropDownDownArrow, searchIcon } from '@/books-utilities/components/global/SVGS/AllSvgs';
import SelectCountry from '../../../../components/global/SelectCountry';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import { useForm } from 'react-hook-form';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import Loader from '@/books-utilities/components/global/Loder/Loader';
import ReactPhoneInput from '@/components/global/ReactPhoneInput';
import Bluebtn from '@/books-utilities/components/global/Bluebtn';
import { useMutation, useQuery } from '@tanstack/react-query';

import { add_contact_api_path, company_house_api_path, num_of_counts_api_path, track_user_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { toast } from 'sonner';
import Companyhouse_list from '@/books-utilities/components/global/companylist/Companyhouse_list';
import axios from 'axios';
import { email_validation_not_required, email_validation_required, number_validation_not_required, number_validation_required } from '@/books-utilities/utils/validations/input_vaildations';
import { rq_num_of_customers } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import Context from '@/books-utilities/utils/context';
import selected_customer_hook from '@/books-utilities/context/customer_states';
import selected_supplier_hook from '@/books-utilities/context/supplier_states';
import Currency_dropdown_rhf from '../../global/Currency_dropdown_rhf';
import Location_drop from '../../../../components/global/SelectCountry';
import Dynamic_btn from '../../global/Dynamic_btn';
import IconSearch from '@/components/icon/icon-search';
import { timeZones } from '@/app/constants/dropdowns';
import GlobalRefIdInput from '@/components/global/GlobalRefIdInput';
import Prefix_modal from '../../global/global_modals/Prefix_modal';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import current_company_hook from '@/books-utilities/context/current_company_states';
import Global_number_input from '@/components/global/Global_number_input';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import IconInfoCircle from '@/components/icon/icon-info-circle';
import PopUp from '@/components/PopUp';
import CreateContactPerson from '../../contacts/contactPersons/CreateContactPerson';
import GlobalDropdown_advance from '@/components/global/GlobalDropdown_advance';
import { vat_treatments } from '@/books-utilities/utils/drop_down_options/dropdown_options';
import AnimateHeight from 'react-animate-height';
import AdvancePaymentTermsDropdown from '@/books-utilities/components/custom_dropdowns/paymentTermsDropdown/AdvancepaymentTermsDropdown';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import get_default_ref_id_ssr from '@/books-utilities/utils/actions/get_default_ref_id';
const CreateContactDrawer = ({ modal, contact_type = 'customer' }) => {
    // console.log(first)
    const {
        register,
        handleSubmit,
        watch,
        getValues,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

    let contact_person_field = 'contact_person';

    let entity_or_customer_type = watch('type');
    let contact_person = watch(contact_person_field);

    const { message, setMessage } = useContext(Context);
    const { selected_customer, set_selected_customer } = selected_customer_hook();
    const { selected_supplier, set_selected_supplier } = selected_supplier_hook();

    // -- Basic states --
    const [countryDetail, setcountryDetail] = useState(null);
    const [isOpenContactPersonModal, setIsOpenContactPersonModal] = useState(false);
    let customer_type = entity_or_customer_type; // 'company' = Company, 'individual' = Individual
    const [selectCompany, setSelectCompany] = useState(null);
    const [showcompanyhouseportal, setShowcompanyhouseportal] = useState(false);
    const [showCompanies, setShowCompanies] = useState(false);
    const [loading, setLoading] = useState(false);
    const [companiesdata, setCompaniesdata] = useState([]);
    const [officers_name, setOfficers_name] = useState([]);
    const [new_id, setNew_id] = useState(null);

    // -- Toggles for new sections --
    const [billingEmailSameAsAccountEmail, setBillingEmailSameAsAccountEmail] = useState(false);
    const [shippingSameAsBilling, setShippingSameAsBilling] = useState(true);

    // -- Query to get next ID --
    const fetchNewId = async () => {
        const num = await get_default_ref_id_ssr(contact_type);
        return num;
    };

    const { isPending, error, data, refetch } = useQuery({
        queryKey: [rq_num_of_customers],
        queryFn: fetchNewId,
        staleTime: Infinity,
        cacheTime: 0,
        refetchOnMount: true,
    });

    // console.log(data?.payload);

    useEffect(() => {
        refetch();
        // Refresh the "new_id" each time query completes
        if (data && data !== new_id) {
            setNew_id(data);
            setValue('cusID', data);
        }
    }, [data, new_id, setValue, refetch]);

    useEffect(() => {
        if (billingEmailSameAsAccountEmail) {
            let account_email = watch('email');
            setValue('billing_email', account_email);
        }
    }, [billingEmailSameAsAccountEmail]);

    // useEffect(() => {}, [customer_type]);

    // -- Company House Sync logic --
    const CompanySelected = async (e) => {
        e.preventDefault();
        if (!selectCompany) {
            toast.error(`Please enter a valid company name/number to sync`);
            return;
        }
        setLoading(true);

        try {
            const result = await axios.get(company_house_api_path, {
                params: { name: selectCompany },
            });
            if (result?.data?.payload?.items) {
                setCompaniesdata(result.data.payload.items);
            } else {
                setCompaniesdata([result.data.payload]);
            }
            setShowCompanies(true);
        } catch (err) {
            setCompaniesdata([]);
            if (err.response?.data?.msg) {
                toast.error(err.response.data.msg);
            } else {
                toast.error(err.message);
            }
        } finally {
            setLoading(false);
        }
    };

    // Add useEffect to handle default selection when officers_name changes
    useEffect(() => {
        if (officers_name?.length > 0) {
            // Set the first officer as default selection
            const defaultOfficer = officers_name[0];

            // Set the dropdown value
            setValue('contact', defaultOfficer);

            // Pre-fill the firstname and lastname
            set_officers_data(defaultOfficer);
        }
    }, [officers_name]); // Run when officers_name changes

    function set_officers_data(nameString) {
        // Handle empty or undefined values
        if (!nameString || !nameString.trim()) {
            setValue('firstname', '');
            setValue('lastname', '');
            return;
        }

        // nameString from "LastName,FirstName" format
        const parts = nameString.split(',');
        const firstname = parts[1] || '';
        const lastname = parts[0] || '';

        setValue('firstname', firstname.trim());
        setValue('lastname', lastname.trim());

        console.log('Officer selected:', nameString);
        console.log('Split into - First:', firstname.trim(), 'Last:', lastname.trim());
    }

    // -- Mutation to add (customer/supplier) --
    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error) => {
            console.log(error)
            toast.error(error.message);
        },
        onSuccess: async (data) => {
            await revalidate();
            if (modal) {
                // If opened in a modal, set the relevant context
                if (contact_type == 'customer') {
                    set_selected_customer(data?.payload);
                } else if (contact_type == 'supplier') {
                    set_selected_supplier(data?.payload);
                }
            }
            toast.success(`Your ${contact_type} is created successfully.`);
            reset();
            setMessage(null);
        },
    });

    const [active, setActive] = useState('1');
    const togglePara = (value) => {
        setActive((oldValue) => {
            return oldValue === value ? '' : value;
        });
    };

    // -- Submit logic: gather form, add toggles, pass to backend
    const onSubmit = async (formData) => {
        // Basic location
        if (countryDetail?.code) {
            formData.country = countryDetail.code;
        }
        // Company/Individual
        formData.type = customer_type; // 'company' or 'individual'

        formData.cusID = formData.cusID?.toUpperCase();

        // If "billing email same as account email" is on, copy the email
        if (billingEmailSameAsAccountEmail) {
            formData.billing_email = formData.email || '';
        }

        // If "shipping same as billing" is on, copy all relevant fields
        if (shippingSameAsBilling) {
            formData.shipping_email = formData.billing_email || formData.email || '';
            formData.shipping_phone = formData.billing_phone || formData.phone;
            formData.shipping_language = formData.billing_language;
            formData.shipping_timezone = formData.billing_timezone;
            formData.shipping_address_1 = formData.billing_address_1;
            formData.shipping_address_2 = formData.billing_address_2;
            formData.shipping_city = formData.billing_city;
            formData.shipping_county = formData.billing_county;
            formData.shipping_post_code = formData.billing_post_code;
            formData.shipping_country = formData.billing_country;
        }
      

        mutation.mutate({
            url: `${process.env.BACKEND_URL}${add_contact_api_path}`,
            payload: formData,
        });
    };

    // if (isPending) {
    //     return (
    //         <div className="flex h-screen">
    //             <span className="m-auto mb-10 inline-block h-12 w-12 animate-spin rounded-full border-4 border-transparent border-l-primary align-middle"></span>
    //         </div>
    //     );
    // }

    // console.log(watch('contact_type'))

    console.log(companiesdata);

    return (
        <>
            
            {/* Company Sync */}

            
            {showcompanyhouseportal ? (
                <>
                    <div className="mx-2 mt-5">
                        <div
                            onClick={() => {
                                setShowcompanyhouseportal(false);
                            }}
                            className="mt-3 flex cursor-pointer items-center gap-1"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
                                <path d="M10.3926 4.4082L6.39258 8.4082L10.3926 12.4082" stroke="#0E1726" stroke-width="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <h2 className="text-[14px] font-semibold ">Back</h2>
                        </div>
                        <h3 className="mx-2 mt-6 text-[24px] font-semibold">Here's what we found</h3>

                        <h2 className="mx-2 mb-4 mt-2 text-[14px] text-[#888EA8]">Here’s the company information pulled from Companies House records.</h2>

                        <form onSubmit={CompanySelected} className="mb-4 border-b border-slate-200 pb-3">
                            <div className="flex flex-col  items-end md:flex-row gap-4 md:items-center">
                                <div className="mb-2 w-full  md:mb-0 md:w-[70%]">
                                    <input
                                        autoFocus
                                        type="search"
                                        className="form-input cursor-pointer"
                                        placeholder="Company name or number"
                                        value={selectCompany || ''}
                                        onChange={(e) => setSelectCompany(e.target.value)}
                                    />
                                </div>
                                <Dynamic_btn type="submit" icon={<IconSearch />} text="Sync company" className="btn text-nowrap btn-primary gap-1" loading={loading} disabled={loading} />
                            </div>
                        </form>

                        <div className="">
                            {showCompanies && selectCompany && (
                                <Companyhouse_list
                                    data={companiesdata}
                                    setValue={setValue}
                                    setSelectCompany={setSelectCompany}
                                    setOfficers_name={setOfficers_name}
                                    showcompanyhouseportal={showcompanyhouseportal}
                                    setShowcompanyhouseportal={setShowcompanyhouseportal}
                                />
                            )}
                        </div>
                    </div>
                </>
            ) : (
                <>
                    {/* MAIN FORM */}
                    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-[550px]   p-4 md:p-6">
                        {/* BASIC DETAILS */}
                        <h3 className="mb-3 text-[14px] font-bold dark:text-dark-light">Basic Details</h3>

                        {/* Contact Type / Location row */}
                        <div className="mb-4 grid grid-cols-1 items-center gap-4 md:grid-cols-2">
                            {/* Contact Location */}

                            <div className=" ">
                                <GlobalDropdown
                                    label="Contact type"
                                    label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                    name="contact_type"
                                    register={register}
                                    setValue={setValue}
                                    validation={false}
                                    watch={watch}
                                    disabled={true}
                                    errors={errors}
                                    defaultValue={contact_type}
                                    options={['Customer', 'Supplier', 'Prospect', 'General Contact']}
                                    placeholder="Select type"
                                />
                            </div>

                            <div className="w-full ">
                                <SelectCountry label={`Contact Location*`} icon={DropDownDownArrow} setcountryDetail={setcountryDetail} />
                            </div>

                            {/* Entity Type (Company / Individual) */}
                        </div>

                        <div className="mb-4 grid grid-cols-1 items-center gap-4 md:grid-cols-2">
                            <div className=" ">
                                <GlobalDropdown
                                    label="Entity Type"
                                    label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                    name="type"
                                    register={register}
                                    validation={true}
                                    setValue={setValue}
                                    errors={errors}
                                    options={['Company', 'Individual']} // Simple array as required
                                    defaultValue={'company'}
                                    placeholder="Select entity type"
                                />
                            </div>

                            <div className="">
                                <label className="mb-3 text-[14px] font-[600] dark:text-dark-light" htmlFor="">
                                    Contact Owner
                                </label>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsOpenContactPersonModal(true);
                                    }}
                                    className="flex w-full rounded-lg border p-2 px-3 dark:border-dark dark:text-dark-light "
                                >
                                    {contact_person ? contact_person?.firstname : 'Select Contact person'}
                                </button>
                            </div>
                        </div>

                        {/* First/Last name row (for primary contact) */}
                        <div className="mb-4  grid grid-cols-1 items-center gap-4 md:grid-cols-2">
                            {/* <div className="mb-2 w-full  md:mb-0 md:w-1/3">
                        <GlobalDropdown name="title" label="Title" register={register} validation={false} errors={errors} options={['Mr', 'Mrs', 'Miss', 'Ms']} placeholder="Mr / Ms / Mrs..." />
                    </div> */}
                            <div className="w-full ">
                                <GlobalTextInput
                                    label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                    label="First Name"
                                    name="firstname"
                                    register={register}
                                    errors={errors}
                                    placeholder="First Name"
                                    validation={true}
                                />
                            </div>
                            <div className="w-full ">
                                <GlobalTextInput
                                    label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                    label="Last Name"
                                    name="lastname"
                                    register={register}
                                    errors={errors}
                                    placeholder="Last Name"
                                />
                            </div>
                        </div>

                        <div className=" mb-4 w-full ">
                            <GlobalRefIdInput
                                label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                label={'Contact ID'}
                                name={'cusID'}
                                defaultValue={watch('cusID') || new_id}
                                register={register}
                                watch={watch}
                                setValue={setValue}
                                validation={true}
                                errors={errors}
                                placeholder={'CUS-XXX'}
                                ref_id={true}
                                disabled={true}
                            />
                        </div>

                        <div className="mb-4 ">
                            <div className="w-full  ">
                                <GlobalTextInput
                                    label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                    label="Account email"
                                    name="email"
                                    register={register}
                                    validation={email_validation_required}
                                    errors={errors}
                                    placeholder="example@gmail.com"
                                />
                            </div>
                        </div>

                        <div className="mb-4 ">
                            <ReactPhoneInput
                                label="Phone"
                                label_style="dark:text-white  text-[14px] font-[400]"
                                name="phone"
                                register={register}
                                watch={watch}
                                setValue={setValue}
                                errors={errors}
                                placeholder="Enter phone number"
                            />
                        </div>

                        {/* Name + Reg No row */}

                        {customer_type === 'company' && (
                            <div className=" mb-4 grid grid-cols-1  items-center gap-4 ">
                                <div className="relative  w-full  ">
                                    <GlobalTextInput
                                        label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                        label={customer_type === 'company' ? 'Company Name*' : `${contact_type} Name*`}
                                        name="name"
                                        register={register}
                                        validation
                                        errors={errors}
                                        placeholder="Company / Contact name"
                                    />
                                    <span
                                        onClick={() => {
                                            setShowcompanyhouseportal(true);
                                        }}
                                    >
                                        <IconSearch className="absolute bottom-[10%] right-[10px] h-6 w-6 cursor-pointer text-light_grey" />
                                    </span>
                                </div>
                                <div className="w-full  ">
                                    <GlobalTextInput
                                        label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                        label={customer_type === 'company' ? 'Company Number' : `${contact_type} Number`}
                                        name="reg_no"
                                        register={register}
                                        errors={errors}
                                        placeholder="Company / Contact number"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Officers dropdown if user used Company House */}
                        {officers_name?.length > 0 && (
                            <div className="mb-4 ">
                                <GlobalDropdown
                                    label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                    label="Primary Contact (Officers)"
                                    name="contact"
                                    getValues={getValues}
                                    register={register}
                                    validation={false}
                                    watch={watch}
                                    errors={errors}
                                    setValue={(k, val) => set_officers_data(val)}
                                    options={officers_name}
                                    placeholder="Sync from Company House"
                                />
                            </div>
                        )}

                        {/* Contact ID + Account Email row */}

                        {/* Basic phone row */}

                        <div className=" mb-4 grid grid-cols-1 items-center gap-4 md:grid-cols-2 ">
                            <div className="">
                                <label className="text-[14px] text-danger">Currency</label>
                                <Currency_dropdown_rhf
                                    label_style={'text-[14px] font-[600]'}
                                    searching={true}
                                    register={register}
                                    name="currency"
                                    validation={true}
                                    errors={errors}
                                    setValue={setValue}
                                    watch={watch}
                                    input={true}
                                    placeholder={'customer currency'}
                                />
                            </div>
                            <div className="">
                                <Global_number_input
                                    label={'Credit Limit'}
                                    label_style={'text-[14px] dark:text-dark-light'}
                                    name={'creditLimit'}
                                    defaultValue={null}
                                    register={register}
                                    setValue={setValue}
                                    validation={number_validation_not_required}
                                    errors={errors}
                                    placeholder={'Credit Limit'}
                                />
                            </div>
                        </div>

                        <div className=" mb-5 mt-3 grid grid-cols-1 items-center gap-4 md:grid-cols-2 ">
                            <div className="mb-2 w-full  md:mb-0 ">
                                <AdvancePaymentTermsDropdown
                                    label={'Payment Term'}
                                    label_style={'text-[14px] dark:text-dark-light'}
                                    name="payment_term"
                                    setValue={setValue}
                                    watch={watch}
                                    register={register}
                                    placeholder={'select terms'}
                                    fieldstoshow={'name'}
                                    defaultValue={null}
                                    validation={true}
                                    errors={errors}
                                    hideCustom={true}
                                />
                            </div>
                            <div className="mb-2 w-full  md:mb-0 ">
                                <div className="flex w-full items-end">
                                    <div className="w-full">
                                        <Global_number_input
                                            label={'Opening balance'}
                                            label_style={'text-[14px] font-[600] dark:text-dark-light'}
                                            name={'opening_balance'}
                                            register={register}
                                            validation={number_validation_not_required}
                                            errors={errors}
                                            placeholder={'Opening balance'}
                                        />
                                    </div>

                                    <Tippy content="Opening balance will be treated with organization base currency" theme="info" className="rounded-md p-2 text-white">
                                        <button type="button" className="ml-2">
                                            <IconInfoCircle />
                                        </button>
                                    </Tippy>
                                </div>
                            </div>
                        </div>

                        {/* BILLING INFORMATION */}

                        <div className="space-y-2  pt-2 font-semibold">
                            <div className="rounded  ">
                                <button type="button" className={`flex items-center  gap-3 text-black dark:bg-[#1b2e4b] ${active === '1' ? '!text-primary' : ''}`} onClick={() => togglePara('1')}>
                                    <div className="text-[14px] font-[600] dark:text-dark-light">Billing information</div>
                                    <div className={`ltr:ml-auto rtl:mr-auto ${active === '1' ? 'rotate-90' : 'rotate-0'}`}>
                                        <svg height="19" width="19" fill="none" viewBox="0 0 19 19" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M7.49731 13.7871L11.9973 9.28711L7.49731 4.78711" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                                        </svg>
                                    </div>
                                </button>
                                <div>
                                    <AnimateHeight duration={300} height={active === '1' ? 'auto' : 0}>
                                        <div className="space-y-2   text-[13px] text-black dark:border-[#1b2e4b]">
                                            {/* Toggle: billing email same as account email */}

                                            {/* If toggle is OFF, show the billing email field */}

                                            <div className=" w-full pb-4 ">
                                                <div className="mt-4 flex items-center justify-between">
                                                    <div className="text-[14px] font-[600] dark:text-dark-light">Billing Email</div>

                                                    <div className="flex items-center ">
                                                        <label className="mr-3 text-[14px] text-[#0E1726]">Same as account email</label>

                                                        <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                                            <input
                                                                type="checkbox"
                                                                className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                                                id="custom_switch_checkbox1"
                                                                checked={billingEmailSameAsAccountEmail}
                                                                onChange={() => setBillingEmailSameAsAccountEmail(!billingEmailSameAsAccountEmail)}
                                                            />
                                                            <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                                        </label>
                                                    </div>
                                                </div>

                                                {/* Additional Billing fields (phone, currency, language, timezone, addresses, etc.) */}

                                                <GlobalTextInput
                                                    label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                                    // label="Billing Email"
                                                    name="billing_email"
                                                    register={register}
                                                    validation={email_validation_not_required}
                                                    errors={errors}
                                                    placeholder="example@gmail.com"
                                                />
                                            </div>

                                            <div className=" w-full  pb-4">
                                                <ReactPhoneInput
                                                    label="Billing Phone"
                                                    label_style="dark:text-white  text-[14px] font-[600]"
                                                    name="billing_phone"
                                                    register={register}
                                                    watch={watch}
                                                    setValue={setValue}
                                                    errors={errors}
                                                    placeholder="Enter phone number"
                                                />
                                            </div>

                                            <div className="grid grid-cols-1 items-center gap-4 pb-4 md:grid-cols-2">
                                                <div className="w-full  ">
                                                    <GlobalDropdown
                                                        label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                                        label={'Time zone'}
                                                        name={'billing_timezone'}
                                                        register={register}
                                                        errors={errors}
                                                        placeholder={'Select time zone'}
                                                        setValue={setValue}
                                                        watch={watch}
                                                        options={timeZones}
                                                        searching={true}
                                                    />
                                                </div>

                                                <div className=" w-full  ">
                                                    <GlobalDropdown
                                                        label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                                        label="Language"
                                                        name="billing_language"
                                                        watch={watch}
                                                        register={register}
                                                        setValue={setValue}
                                                        errors={errors}
                                                        options={['English', 'Spanish', 'French', 'German', 'Other']}
                                                        placeholder="Select Language"
                                                    />
                                                </div>
                                            </div>

                                            {/* <div className="mb-3">
                         
                        </div> */}

                                            {/* Billing Address fields */}
                                                                            
                                            <div className="pb-4 ">
                                                <div className=" w-full  pb-4">
                                                    <GlobalTextInput
                                                        label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                                        label="Address line 1"
                                                        name="billing_address_1"
                                                        register={register}
                                                        errors={errors}
                                                        placeholder="Billing address line 1"
                                                    />
                                                </div>
                                                <div className="w-full  ">
                                                    <GlobalTextInput
                                                        label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                                        label="Address line 2"
                                                        name="billing_address_2"
                                                        register={register}
                                                        errors={errors}
                                                        placeholder="Billing address line 2"
                                                    />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-1 items-center gap-4 pb-4 md:grid-cols-2">
                                                <div className=" w-full  ">
                                                    <GlobalTextInput
                                                        label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                                        label="City"
                                                        name="billing_city"
                                                        register={register}
                                                        errors={errors}
                                                        placeholder="Billing city"
                                                    />
                                                </div>
                                                <div className="w-full  ">
                                                    <GlobalTextInput
                                                        label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                                        label="County"
                                                        name="billing_county"
                                                        register={register}
                                                        errors={errors}
                                                        placeholder="County / State"
                                                    />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-1 items-center gap-4 pb-4 md:grid-cols-2 ">
                                                <div className="">
                                                    <GlobalTextInput
                                                        label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                                        label="Post Code"
                                                        name="billing_post_code"
                                                        register={register}
                                                        errors={errors}
                                                        placeholder="Billing post code"
                                                    />
                                                </div>
                                                <div className="w-full ">
                                                    <SelectCountry
                                                        label="Country"
                                                        icon={DropDownDownArrow}
                                                        // If you need a separate state for billing country, you can manage it similarly:
                                                        setcountryDetail={(val) => {
                                                            // You might store it in form state or a separate piece of state.
                                                            setValue('billing_country', val.code);
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </AnimateHeight>
                                </div>
                            </div>
                        </div>

                        {/* SHIPPING DETAILS */}

                                        
                        <div className="mt-10 flex justify-between">
                            <h3 className="  text-[14px] font-semibold dark:text-dark-light">Shipping Details</h3>
                            <div className="flex items-center pb-4 ">
                                <label className="mr-3 text-[14px]  text-[#0E1726]">Same as billing details</label>

                                <label className="relative mb-0 h-4 w-7 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0"
                                        id="custom_switch_checkbox2"
                                        checked={shippingSameAsBilling}
                                        onChange={() => setShippingSameAsBilling(!shippingSameAsBilling)}
                                    />
                                    <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                                </label>
                            </div>
                        </div>
                        {/* If toggle is OFF, show shipping fields */}
                        {!shippingSameAsBilling && (
                            <>
                                <div className="pb-4 ">
                                    <GlobalTextInput
                                        label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                        label="Shipping email"
                                        name="shipping_email"
                                        register={register}
                                        errors={errors}
                                        placeholder="Shipping email"
                                    />
                                </div>

                                <div className="w-full pb-4">
                                    <ReactPhoneInput label="Shipping Phone" name="shipping_phone" register={register} watch={watch} setValue={setValue} errors={errors} placeholder="Shipping phone" />
                                </div>

                                <div className="grid grid-cols-1 items-center gap-4 pb-4 md:grid-cols-2">
                                    <div className="w-full  ">
                                        <GlobalDropdown
                                            label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                            label={'Time zone'}
                                            name={'shipping_timezone'}
                                            register={register}
                                            errors={errors}
                                            placeholder={'Select time zone'}
                                            setValue={setValue}
                                            watch={watch}
                                            options={timeZones}
                                            searching={true}
                                        />
                                    </div>
                                    <div className=" w-full  ">
                                        <GlobalDropdown
                                            label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                            label="Language"
                                            name="shipping_language"
                                            register={register}
                                            watch={watch}
                                            setValue={setValue}
                                            errors={errors}
                                            options={['English', 'Spanish', 'French', 'German', 'Other']}
                                            placeholder="Select Language"
                                        />
                                    </div>
                                </div>

                                {/* Billing Address fields */}
                                <div className="pb-4 ">
                                    <div className=" w-full  pb-4">
                                        <GlobalTextInput
                                            label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                            label="Address line 1"
                                            name="shipping_address_1"
                                            register={register}
                                            errors={errors}
                                            placeholder="Billing address line 1"
                                        />
                                    </div>
                                    <div className="w-full  ">
                                        <GlobalTextInput
                                            label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                            label="Address line 2"
                                            name="shipping_address_2"
                                            register={register}
                                            errors={errors}
                                            placeholder="Billing address line 2"
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 items-center gap-4 pb-4 md:grid-cols-2">
                                    <div className=" w-full  ">
                                        <GlobalTextInput
                                            label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                            label="City"
                                            name="shipping_city"
                                            register={register}
                                            errors={errors}
                                            placeholder="Billing city"
                                        />
                                    </div>
                                    <div className="w-full  ">
                                        <GlobalTextInput
                                            label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                            label="County"
                                            name="shipping_county"
                                            register={register}
                                            errors={errors}
                                            placeholder="County / State"
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 items-center gap-4 pb-4 md:grid-cols-2 ">
                                    <div className="w-full ">
                                        <SelectCountry
                                            label="Country"
                                            icon={DropDownDownArrow}
                                            // If you need a separate state for billing country, you can manage it similarly:
                                            setcountryDetail={(val) => {
                                                // You might store it in form state or a separate piece of state.
                                                setValue('shipping_country', val.code);
                                            }}
                                        />
                                    </div>

                                    <div className="">
                                        <GlobalTextInput
                                            label_style={'text-[14px] font-[600]'}
                                            label="Post Code"
                                            name="shipping_post_code"
                                            register={register}
                                            errors={errors}
                                            placeholder="Post code"
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        {/* TAX STATUS + TAX ID */}
                        <h3 className="mb-3 mt-2  text-[14px] font-semibold dark:text-dark-light">Tax Details</h3>
                        <h2 className=" pb-2 text-[14px] text-[#6E7191] dark:text-dark-light">
                            Review our guide on tax statuses to select the best fit for your
                            <br />
                            customer.
                        </h2>
                        <div className="grid grid-cols-1 items-center gap-4 pb-4 md:grid-cols-2">
                            <div className=" ">
                                <GlobalDropdown
                                    label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                    label={'Tax Status *'}
                                    name="tax_status"
                                    register={register}
                                    watch={watch}
                                    setValue={setValue}
                                    validation={true}
                                    errors={errors}
                                    options={['Taxable', 'Exempt', 'Reverse charge']}
                                    defaultValue={'Taxable'}
                                    placeholder="Select a tax status"
                                />
                            </div>

                            <div className="">
                                <GlobalDropdown_advance
                                    label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                    label={'Tax Treatment *'}
                                    name={'tax_treatment'}
                                    register={register}
                                    validation={true}
                                    errors={errors}
                                    placeholder={'Select vat treatment'}
                                    setValue={setValue}
                                    options={vat_treatments}
                                    defaultValue={vat_treatments[0]?.key}
                                    searching={true}
                                />
                            </div>
                        </div>

                        {/* Tax ID type & ID */}
                        <div className="grid grid-cols-1 items-center gap-4 pb-4 md:grid-cols-2">
                            <div className=" ">
                                <GlobalDropdown
                                    label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                    label="Tax ID"
                                    name="tax_id_type"
                                    setValue={setValue}
                                    watch={watch}
                                    register={register}
                                    validation={false}
                                    errors={errors}
                                    options={['VAT', 'EIN', 'GST', 'Other']}
                                    placeholder="Select Tax ID Type"
                                />
                            </div>
                            <div className=" w-full ">
                                <GlobalTextInput
                                    label_style={'text-[14px] dark:text-dark-light font-[600]'}
                                    name="tax_id"
                                    label={'Tax Registration #'}
                                    register={register}
                                    errors={errors}
                                    placeholder="Enter Tax ID"
                                />
                            </div>
                        </div>

                        {/* ACTION BUTTONS */}
                        <div className="mt-10 flex justify-between gap-4  ">
                            <div>
                                <Bluebtn
                                    text="Cancel"
                                    type="button"
                                    className="btn btn-outline-danger"
                                    onClick={() => {
                                        // If you want to close modal or reset form
                                        reset();
                                        setMessage(null);
                                    }}
                                />
                            </div>
                            <div>
                                {' '}
                                <Dynamic_btn text={`Create ${contact_type}`} type="submit" disabled={mutation?.isPending} loading={mutation?.isPending} />
                            </div>
                        </div>

                        {/* contact person modal */}

                        {/* contact person modal */}
                    </form>
                    <PopUp modalTitle={'Add Contact Person'} modal={isOpenContactPersonModal} setModal={setIsOpenContactPersonModal} maxWidth={'max-w-2xl'}>
                        <div className="m-2 p-2">
                            <CreateContactPerson
                                onCreate={(obj) => {
                                    setValue(contact_person_field, obj);
                                }}
                                closeFn={() => {
                                    setIsOpenContactPersonModal(false);
                                }}
                            />
                        </div>
                    </PopUp>
                </>
            )}
        </>
    );
};


export default CreateContactDrawer;
