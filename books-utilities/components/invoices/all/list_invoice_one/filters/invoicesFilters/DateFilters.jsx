import IconCaretDown from '@/components/icon/icon-caret-down';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import ClickAwayListener from 'react-click-away-listener';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { useSelector } from 'react-redux';

const DateFilters = ({ onSelect, appliedFilters, setappliedFilters }) => {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    const dateOptions = [
        { label: 'Today', value: 'Today' },
        { label: 'Yesterday', value: 'Yesterday' },
        { label: 'This week', value: 'This week' },
        { label: 'Last week', value: 'Last week' },
        { label: 'This month', value: 'This month' },
        { label: 'Last month', value: 'Last month' },
        { label: 'This quarter', value: 'This quarter' },
        { label: 'Last quarter', value: 'Last quarter' },
        { label: 'Last 6 months', value: 'Last 6 months' },
        { label: 'Last 12 months', value: 'Last 12 months' },
    ];
    const [search, setSearch] = useState('');
    const [isOpen, setIsOpen] = useState(false); // Dropdown open state
    const [title, setTitle] = useState(false);

    useEffect(() => {
        if (!appliedFilters?.daterange) {
            setTitle('');
        }
    }, [appliedFilters]);

    const dropdown_click_away_listener = (e) => {
      
        if (e.target.className && e.target.className?.toString()?.includes('flatpickr')) {
            return;
        }
        if (e.target.className && e.target.className?.toString()?.includes('arrow')) {
            return;
        }
        if (isOpen) {
            setIsOpen(false);
        }
    };

    const select = (range) => {
        const today = moment();
        let startDate = null;
        let endDate = null;

        switch (range) {
            case 'Today':
                startDate = today.startOf('day');
                endDate = today.endOf('day');
                break;
            case 'Yesterday':
                startDate = today.subtract(1, 'days').startOf('day');
                endDate = today.subtract(1, 'days').endOf('day');
                break;
            case 'This week':
                startDate = today.clone().startOf('week').startOf('day'); // Start of the week (Monday)
                endDate = today.clone().endOf('week').endOf('day'); // End of the week (Sunday)
                break;
            case 'Last week':
                startDate = today.clone().subtract(1, 'week').startOf('week').startOf('day');
                endDate = today.clone().subtract(1, 'week').endOf('week').endOf('day');
                break;
            case 'This month':
                startDate = today.clone().startOf('month').startOf('day'); // Start of the month
                endDate = today.clone().endOf('month').endOf('day'); // End of the month
                break;
            case 'Last month':
                startDate = today.clone().subtract(1, 'month').startOf('month').startOf('day');
                endDate = today.clone().subtract(1, 'month').endOf('month').endOf('day');
                break;
            case 'This quarter':
                const quarterStartMonth = Math.floor(today.month() / 3) * 3;
                startDate = today.clone().month(quarterStartMonth).startOf('month').startOf('day'); // Start of the quarter
                endDate = today
                    .clone()
                    .month(quarterStartMonth + 2)
                    .endOf('month')
                    .endOf('day'); // End of the quarter
                break;
            case 'Last quarter':
                const lastQuarterStartMonth = Math.floor(today.month() / 3) * 3 - 3;
                startDate = today.clone().month(lastQuarterStartMonth).startOf('month').startOf('day');
                endDate = today
                    .clone()
                    .month(lastQuarterStartMonth + 2)
                    .endOf('month')
                    .endOf('day');
                break;
            case 'Last 6 months':
                startDate = today.clone().subtract(6, 'months').startOf('day');
                endDate = today.clone().endOf('day');
                break;
            case 'Last 12 months':
                startDate = today.clone().subtract(12, 'months').startOf('day');
                endDate = today.clone().endOf('day');
                break;
            default:
                break;
        }

        let dateArray = [startDate.format('YYYY/MM/DD'), endDate.format('YYYY/MM/DD')];

        let objtoset = { daterange: dateArray };
        onSelect(objtoset);
        setTitle(range || '');
        setIsOpen(false);
    };

    const selectRange = (dates) => {
        if (dates?.length < 2) {
            return;
        }

        let date1 = moment(dates[0]);
        let date2 = moment(dates[1]);

        let dateArray = [date1.format('YYYY/MM/DD'), date2.format('YYYY/MM/DD')];

        let objtoset = { daterange: dateArray };
        onSelect(objtoset);
        setTitle(`${(date1, date2)}` || '');
        setIsOpen(false);
    };
    return (
        <>
            <ClickAwayListener onClickAway={(event) => dropdown_click_away_listener(event)}>
                <div className="relative">
                    <button
                        type="button"
                        autoFocus={true}
                        onClick={() => {
                            setIsOpen(!isOpen);
                        }}
                        className="btn gap-2 dark:text-dark-light shadow-none"
                    >
                        {title ? title : 'Date'}    <svg height="17" width="17" fill="none" viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.3906 6.25616L8.39062 10.2562L4.39062 6.25616" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>

                    {isOpen && (
                        <div className="absolute left-0 top-[100%] z-10 w-[200px] overflow-visible rounded-md shadow-md bg-white p-1 dark:bg-black">
                            <div className="m-1">
                                <input type="search" placeholder='Search' className="form-input cursor-pointer p-2" />
                            </div>
                            <div className="">
                                {dateOptions?.map((obj, index) => {
                                    return (
                                        <>
                                            <div
                                                key={index}
                                                onClick={() => {
                                                    select(obj?.value);
                                                }}
                                            >
                                                <div className="m-1 w-[90%] cursor-pointer rounded-md p-2 capitalize hover:bg-primary hover:text-white">{obj?.label || ''}</div>
                                            </div>
                                        </>
                                    );
                                })}
                                <div
                                    onClick={() => {
                                        console.log('custom clicked');
                                    }}
                                >
                                    <div className="">
                                        <Flatpickr
                                            options={{
                                                mode: 'range',
                                                dateFormat: 'Y-m-d',
                                                position: isRtl ? 'auto right' : 'auto left',
                                            }}
                                            id="range"
                                            defaultValue={'Custom'}
                                            className="form-input dark:text-white"
                                            onChange={(date3) => selectRange(date3)}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </ClickAwayListener>
        </>
    );
};

export default DateFilters;
