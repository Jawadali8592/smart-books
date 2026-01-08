'use client';
import Dropdown from '@/components/dropdown';
import GlobalDropdown from '@/components/global/GlobalDropdown';

import { addplus, bordersvg, del, filter } from './SVG';
import { useForm, useFieldArray } from 'react-hook-form';
import { useSelector } from 'react-redux';
import React, { useState } from 'react';
import Select from 'react-select';
import Bluebtn from '@/books-utilities/components/global/Bluebtn';
import GlobalDropdown_advance from '@/components/global/GlobalDropdown_advance';
import 'react-date-range/dist/styles.css'; // main css file
import 'react-date-range/dist/theme/default.css'; // theme css file
import { DefinedRange } from 'react-date-range';
import queryString from 'query-string';
import { usePathname, useRouter } from 'next/navigation';
import custom_router_hook from '@/books-utilities/context/custom_router';
import DateFilters from '@/books-utilities/components/invoices/all/list_invoice_one/filters/invoicesFilters/DateFilters';
import moment from 'moment';
import { toast } from 'sonner';
import ToggleAccountsWithZeroOrNonZeroValues from './utils/ToggleAccountsWithZeroOrNonZeroValues';

export default function BASICACCURALSECTION() {
    const router = useRouter();
    const pathname = usePathname();
    const {
        register,
        handleSubmit,
        setValue,
        control,
        formState: { errors },
    } = useForm();

    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';

    function formatDateRange(dateRange) {
        // Helper function to format a Date object into YYYY-MM-DD
        const formatDate = (date) => {
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
            const day = String(date.getDate()).padStart(2, '0');
            return `${year}-${month}-${day}`;
        };

        // Get current date
        const today = new Date();

        // Determine the start of the current month
        const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

        // Determine the end of the current month
        const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

        // Extract and format startDate and endDate, defaulting to current month if missing
        const startDate = formatDate(dateRange?.startDate ? new Date(dateRange.startDate) : startOfMonth);
        const endDate = formatDate(dateRange?.endDate ? new Date(dateRange.endDate) : endOfMonth);

        // Return as an array
        return [startDate, endDate];
    }

    const daterange = ['Today', 'This Week', 'This Month', 'months', 'This Quarter', 'This Year', 'Yesterday', 'Previous Week', 'Previous Month', 'Previous Quarter', 'Previous Year', 'Custom'];

    const customStyles2 = {
        control: (provided) => ({
            ...provided,
            minWidth: '200px',
            borderRadius: '8px',
            borderColor: '#ccc',
            boxShadow: 'none',
            padding: '4px 8px',
            borderRadius: '6px',
        }),
        placeholder: (provided) => ({
            ...provided,
            color: '#333',
            fontWeight: 'normal',
        }),
        singleValue: (provided) => ({
            ...provided,
            color: '#333',
            fontWeight: 'normal',
        }),
        menu: (provided) => ({
            ...provided,
            borderRadius: '8px',
            marginTop: '0px',
        }),
        option: (provided, { isFocused, isSelected }) => ({
            ...provided,
            padding: '8px 12px',
            backgroundColor: isSelected ? '#e6f7ff' : isFocused ? '#4361EE' : 'white',
            color: isSelected ? 'black' : isFocused ? 'white' : 'black',
            cursor: 'pointer',
            ':hover': {
                backgroundColor: '#4361EE', // Changes background on hover
                color: 'white', // Changes text to white on hover
            },
        }),
    };

    const Basis = [
        { key: 'accrual', name: 'Accrual' },
        { key: 'cash', name: 'Cash' },
    ];

    const { fields, append, remove } = useFieldArray({ control, name: 'criteria' });
    const [isModalOpen, setIsModalOpen] = useState(false);

    const toggleModal = () => {
        setIsModalOpen(!isModalOpen);
    };
    const [dateRange, setDateRange] = useState(null);

    const { start_routing } = custom_router_hook();

    const onSubmit = (data) => {
        const formattedDates = dateRange;
        if (Array.isArray(formattedDates)) {
            data.daterange = formattedDates;
        }
        if (data.report_basis) {
            data.report_basis = [data.report_basis, 'both'];
        } else if (!data.report_basis) {
            delete data.report_basis;
        }
        let filterPresent = data?.report_basis || data?.daterange;
        if (!filterPresent) {
            toast.error('Please Apply Filters');
            return;
        }
        const q = queryString.stringify(data, { arrayFormat: 'comma' });

        const newUrl = `${pathname}?${q}`;

        start_routing(newUrl, 'push');
        router.push(newUrl);
    };

    // console.log(dateRange);

    const onSelectDate = (data) => {
        const dates1 = data?.daterange[0];
        const dates2 = data?.daterange[1];
        setDateRange([moment(dates1).format('YYYY-MM-DD'), moment(dates2).format('YYYY-MM-DD')]);
    };

    // const [selectedOption, setSelectedOption] = useState(null);

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex flex-wrap items-center justify-between gap-6 px-2">
                    <div className=''>
                        <div className="flex gap-1">
                            {filter}
                            <h3 className="dark:text-dark-light">Filters :</h3>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 p-1 text-[14px] font-medium xl:flex-nowrap ">
                            {/* <div className="">
                            <Dropdown
                                placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                                btnClassName="btn btn-outline-primary btn-md dropdown-toggle"
                                button={
                                    <>
                                        <p className="w-[150px] text-left">DATE</p>{' '}
                                    </>
                                }
                            >
                                <DefinedRange
                                    ranges={[
                                        {
                                            startDate: new Date(),
                                            endDate: null,
                                            key: 'selection',
                                        },
                                    ]}
                                    onChange={(item) => setDateRange(item.selection)}
                                />
                            </Dropdown>
                        </div> */}
                            <div className="mt-1">
                                <DateFilters onSelect={onSelectDate} appliedFilters={null} setappliedFilters={null} />
                            </div>

                            <div className=" rounded-[6px] md:w-[280px] md:px-4 xl:mx-auto  ">
                                <GlobalDropdown_advance name={'report_basis'} register={register} setValue={setValue} errors={errors} options={Basis} placeholder={'Report Basis'} />
                            </div>

                            {/* <div>
                        <button onClick={toggleModal} className="flex items-center gap-2 whitespace-nowrap rounded-[6px] border-[1px] border-black border-opacity-[0.2]  p-1 px-4 py-[10px] ">
                            {addplus}
                            <h3>More filters</h3>
                        </button>

                        {isModalOpen && (
                            <div className="fixed inset-0  z-50 flex items-center justify-center bg-gray-900 bg-opacity-50 p-8 ">
                                <div className="w-full  max-w-[1200px] rounded-md bg-white p-6 shadow-lg">
                                    <h3 className="mb-4 text-[14px] font-medium text-[#EC563C]">Date Range*</h3>
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        {fields.map((field, index) => (
                                            <div key={field.id} className="mb-2 flex items-center gap-[14px]">
                                                <span className="bg-[#F7F7F7] p-2">{index + 1}</span>
                                                <select {...register(`criteria.${index}.field`)} className="w-full max-w-[280px] rounded-[6px] border p-2">
                                                    <option value="">Select a field</option>
                                                    <option value="date">Date</option>
                                                    <option value="amount">Amount</option>
                                                  
                                                </select>

                                                <select {...register(`criteria.${index}.comparator`)} className="w-full max-w-[280px] rounded-[6px] border p-2">
                                                    <option value="">Select a comparator</option>
                                                    <option value="equals">Equals</option>
                                                    <option value="greater_than">Greater Than</option>
                                                    <option value="less_than">Less Than</option>
                                                   
                                                </select>

                                                <input {...register(`criteria.${index}.value`)} placeholder="Enter value" className="w-full max-w-[280px] rounded-[6px] border p-2" />

                                                <button type="button" onClick={() => append({ field: '', comparator: '', value: '' })} className="text-blue-500 flex items-center  p-2 ">
                                                    {addplus}
                                                </button>

                                                <button type="button" onClick={() => remove(index)} className="text-red-500">
                                                    {del}
                                                </button>
                                            </div>
                                        ))}

                                        <button type="button" onClick={() => append({ field: '', comparator: '', value: '' })} className="text-blue-500 mt-2 flex items-center p-3">
                                            {addplus} Add More
                                        </button>

                                        <div className="mt-3 h-[1px] w-full bg-[#E0E6ED]"></div>
                                        <div className=" mt-[14px] flex gap-4 p-4 ">
                                            <button type="submit" className="bg-blue-500 rounded-[6px] bg-primary px-3 py-2 text-white ">
                                                Run Report
                                            </button>
                                            <button type="button" onClick={toggleModal} className="rounded-[6px] bg-[#D25747] px-4 py-2 text-white">
                                                Cancel
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}
                    </div> */}

                            {/* <div className="dropdown flex  xl:p-2">
                        <Dropdown
                            placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                            btnClassName="z-0 "
                            button={
                                <button className="flex gap-2  whitespace-nowrap rounded-[6px] border bg-primary p-2 py-3 text-white">
                                    <h3>Run Report</h3>
                                    {bordersvg}
                                </button>
                            }
                        >
                            <ul className="absolute -right-12 !min-w-[200px]">
                              
                                <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:font-medium hover:text-white" role="menuitem">
                                        Save as custom report
                                    </a>
                                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:font-medium hover:text-white" role="menuitem">
                                        Accrual
                                    </a>
                                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:font-medium hover:text-white" role="menuitem">
                                        Cash
                                    </a>
                                </div>
                               
                            </ul>
                        </Dropdown>
                    </div> */}

                            <Bluebtn type={'submit'} text={'Run Report'} className={'  btn btn-primary cursor-pointer px-8 shadow-none'} />
                        </div>
                    </div>

                    <div>
                        <ToggleAccountsWithZeroOrNonZeroValues />
                    </div>
                </div>
            </form>
        </div>
    );
}
