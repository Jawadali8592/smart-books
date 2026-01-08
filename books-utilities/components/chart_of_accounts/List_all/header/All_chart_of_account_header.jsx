'use client';
import top_up_modal_hook from '@/books-utilities/context/top_up_modal_states';
import { create_chart_of_account_form_modal_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';

const All_chart_of_account_header = ({ selectedFilter, setSelectedFilter, searchTerm, setSearchTerm }) => {
    const { set_top_up_modal_state } = top_up_modal_hook();

    const options = ['All Accounts', 'Assets', 'Liabilities', 'Equity', 'Expenses', 'Revenue'];

    const handleFilterChange = (filter) => {
        setSelectedFilter(filter);
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    return (
        <>
            <div className="w-full px-6 py-4 ">
                <div className="flex flex-wrap items-center justify-between  gap-3">
                    <h2 className="text-[18px] font-bold dark:text-dark-light">Active Accounts</h2>

                    <div className="flex w-full  max-w-[400px] items-center space-x-4 ">
                        <input type="text" placeholder="Search..." className="form-input" />
                        <button
                            onClick={() => {
                                set_top_up_modal_state(create_chart_of_account_form_modal_key);
                            }}
                            className="btn btn-outline-primary w-full max-w-[150px] flex-nowrap text-[14px] font-[500]"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path
                                    d="M9.79167 3.75C9.95743 3.75 10.1164 3.81585 10.2336 3.93306C10.3508 4.05027 10.4167 4.20924 10.4167 4.375V9.16667H15.2083C15.3741 9.16667 15.5331 9.23251 15.6503 9.34973C15.7675 9.46694 15.8333 9.62591 15.8333 9.79167C15.8333 9.95743 15.7675 10.1164 15.6503 10.2336C15.5331 10.3508 15.3741 10.4167 15.2083 10.4167H10.4167V15.2083C10.4167 15.3741 10.3508 15.5331 10.2336 15.6503C10.1164 15.7675 9.95743 15.8333 9.79167 15.8333C9.62591 15.8333 9.46694 15.7675 9.34973 15.6503C9.23251 15.5331 9.16667 15.3741 9.16667 15.2083V10.4167H4.375C4.20924 10.4167 4.05027 10.3508 3.93306 10.2336C3.81585 10.1164 3.75 9.95743 3.75 9.79167C3.75 9.62591 3.81585 9.46694 3.93306 9.34973C4.05027 9.23251 4.20924 9.16667 4.375 9.16667H9.16667V4.375C9.16667 4.20924 9.23251 4.05027 9.34973 3.93306C9.46694 3.81585 9.62591 3.75 9.79167 3.75Z"
                                    fill="currentColor"
                                />
                            </svg>
                            <h2>New Account</h2>
                        </button>
                    </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3 text-sm">
                    {options.map((label) => (
                        <button
                            key={label}
                            onClick={() => handleFilterChange(label)}
                            className={`
                                text-[14px] font-[500] transition-colors duration-200
                                ${selectedFilter === label ? 'btn btn-outline-primary' : 'rounded px-4 py-2 text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'}
                            `}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>
        </>
    );
};

export default All_chart_of_account_header;
