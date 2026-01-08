'use client';
import SelectedRows_states from '@/books-utilities/context/SelectedRows_states';
import React, { useEffect, useMemo, useState } from 'react';

const Global_listing_table_sm = ({ children, obj }) => {
    // const [selected_rows, setSelected_rows] = useState([]);
    const { selectedRows, setSelectedRows } = SelectedRows_states();

    const handleCheckboxChange = (id) => {
        if (selectedRows.includes(id)) {
            setSelectedRows(selectedRows.filter((item) => item !== id));
        } else {
            setSelectedRows([...selectedRows, id]);
        }
    };

    // useMemo(() => {
    //     // if (selected_rows?.length > 0) {
    //         setSelectedRows(selected_rows);
    //     // }
    // }, [selected_rows]);
    return (
        <>
            <div key={obj?.id} className={`mt-3 flex  w-full  cursor-pointer rounded-[6px] border  p-3 hover:border-primary ${selectedRows.includes(obj.id) ? 'bg-[#4361EE12]' : 'bg-white dark:bg-black'}`}>
                <div className='mr-1'>
                    <input type="checkbox" className="form-checkbox h-5 w-5 outline-primary" checked={selectedRows.includes(obj.id)} onChange={() => handleCheckboxChange(obj.id)} />
                </div>
                {/* inner content */}
                {children}
                {/* inner content */}
            </div>
        </>
    );
};

export default Global_listing_table_sm;
