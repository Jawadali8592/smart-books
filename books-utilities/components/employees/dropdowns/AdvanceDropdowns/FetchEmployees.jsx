import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { employees_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { rq_get_employees_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';
import WheelLoaderIcon from '@/components/icon/WheelLoaderIcon';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import ClickAwayListener from 'react-click-away-listener';
import PerfectScrollbar from 'react-perfect-scrollbar';

const FetchEmployees = ({ isOpen, setIsOpen, onSelect, toggle_id }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const { isPending, error, data, refetch } = useQuery({
        queryKey: [rq_get_employees_key, isOpen],
        queryFn: async () => {
            let apidata = await get_api_template(`${process.env.BACKEND_URL}${employees_api_path}`);
            return apidata;
        },
        staleTime: 5000,
        cacheTime: 0, // Ensures the data is cleared when component unmounts
        refetchOnMount: true, // Refetches when the component mounts
        retry: 2,
    });

    const employees = data?.payload?.employees;

    const employee_arr = employees?.filter((term) => term?.name?.toLowerCase().includes(searchTerm.toLowerCase()));

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleemployeeselect = (obj) => {
        setSearchTerm('');
        setIsOpen(false);
        onSelect(obj); // Pass selected account to parent
    };

    const dropdown_click_away_listener = (e) => {
        if (e.target.id == toggle_id) {
            return;
        }
        if (isOpen) {
            setIsOpen(false);
        }
    };

    if (isPending) {
        return (
            <>
                {' '}
                <div className="m-5 flex justify-center">
                    <WheelLoaderIcon className="h-5 w-5" />
                </div>{' '}
            </>
        );
    }
    if (error) {
        return (
            <>
                <div className="flex justify-center">
                    <p className="text-center text-[14px] text-red-800">{error?.message}</p>
                </div>{' '}
            </>
        );
    }
    return (
        <div>
            <input
                type="text"
                value={searchTerm}
                autoFocus
                onChange={handleSearchChange}
                placeholder="Search Employee"
                className="form-input m-1 w-[95%] rounded-lg border border-gray-300 px-3 py-2 text-gray-700"
            />

            {employee_arr?.length > 0 ? (
                <>
                    <div className="">
                        <PerfectScrollbar className="max-h-[250px] overflow-y-scroll">
                            {employee_arr.map((obj) => (
                                <div key={obj?.id} onClick={() => handleemployeeselect(obj)} className="cursor-pointer rounded-md px-3 py-2 hover:bg-primary hover:text-white">
                                    {obj?.name}
                                </div>
                            ))}
                        </PerfectScrollbar>
                    </div>
                </>
            ) : (
                <div className="px-3 py-2 text-gray-500">No employee found</div>
            )}
        </div>
    );
};

export default FetchEmployees;
