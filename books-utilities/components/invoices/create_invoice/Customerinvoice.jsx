'use client';
import React, { useState } from 'react';
import Select from 'react-select';

export default function Customerinvoice() {
    const [options, setOptions] = useState([
        { value: 'Bryxo Limited', label: 'Bryxo Limited' },
        { value: 'Digital Ignite', label: 'Digital Ignite' },
    ]);

    const [selectedOption, setSelectedOption] = useState(null);

    const handleAddNewCustomer = () => {
        const newCustomer = prompt('Enter new customer name:');
        if (newCustomer) {
            const newOption = { value: newCustomer, label: newCustomer };
            setOptions((prevOptions) => [...prevOptions, newOption]);
            setSelectedOption(newOption); // Select the newly added customer
        }
    };

    const customStyles = {
        control: (provided) => ({
            ...provided,
            borderRadius: '4px',
            fontSize: '14px',
        }),
        menu: (provided) => ({
            ...provided,
            zIndex: 9999, // Ensure the dropdown appears above other elements
        }),
        option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isFocused ? '#f0f4ff' : 'white',
            color: 'black',
            fontSize: '14px',
        }),
    };

    const customDropdown = [
        {
            label: '+ Add New Customer',
            value: 'add',
            isAddOption: true,
        },
        ...options,
    ];

    const handleChange = (selected) => {
        if (selected?.isAddOption) {
            handleAddNewCustomer();
        } else {
            setSelectedOption(selected);
        }
    };

    return (
        <div>
            <div className="flex items-center justify-between  p-4">
                <div className="flex items-center gap-2 ">
                    {
                        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
                            <path
                                d="M14.1074 9.75C14.1074 9.55109 14.0284 9.36032 13.8878 9.21967C13.7471 9.07902 13.5563 9 13.3574 9H7.35742C7.15851 9 6.96774 9.07902 6.82709 9.21967C6.68644 9.36032 6.60742 9.55109 6.60742 9.75C6.60742 9.94891 6.68644 10.1397 6.82709 10.2803C6.96774 10.421 7.15851 10.5 7.35742 10.5H13.3574C13.5563 10.5 13.7471 10.421 13.8878 10.2803C14.0284 10.1397 14.1074 9.94891 14.1074 9.75ZM13.1074 12.75C13.1074 12.5511 13.0284 12.3603 12.8878 12.2197C12.7471 12.079 12.5563 12 12.3574 12H7.35742C7.15851 12 6.96774 12.079 6.82709 12.2197C6.68644 12.3603 6.60742 12.5511 6.60742 12.75C6.60742 12.9489 6.68644 13.1397 6.82709 13.2803C6.96774 13.421 7.15851 13.5 7.35742 13.5H12.3574C12.5563 13.5 12.7471 13.421 12.8878 13.2803C13.0284 13.1397 13.1074 12.9489 13.1074 12.75ZM13.3574 15C13.5563 15 13.7471 15.079 13.8878 15.2197C14.0284 15.3603 14.1074 15.5511 14.1074 15.75C14.1074 15.9489 14.0284 16.1397 13.8878 16.2803C13.7471 16.421 13.5563 16.5 13.3574 16.5H7.35742C7.15851 16.5 6.96774 16.421 6.82709 16.2803C6.68644 16.1397 6.60742 15.9489 6.60742 15.75C6.60742 15.5511 6.68644 15.3603 6.82709 15.2197C6.96774 15.079 7.15851 15 7.35742 15H13.3574Z"
                                fill="#888EA8"
                            />
                            <path
                                fill-rule="evenodd"
                                clipRule="evenodd"
                                d="M6.60742 21.7499H19.6074C20.3368 21.7499 21.0362 21.4601 21.552 20.9444C22.0677 20.4287 22.3574 19.7292 22.3574 18.9999V13.4999C22.3574 13.301 22.2784 13.1102 22.1378 12.9695C21.9971 12.8289 21.8063 12.7499 21.6074 12.7499H18.3574V4.94287C18.3574 3.51987 16.7484 2.69188 15.5904 3.51888L15.4154 3.64388C15.0322 3.9159 14.5737 4.0617 14.1038 4.06099C13.6338 4.06027 13.1758 3.91307 12.7934 3.63988C12.155 3.18554 11.391 2.94141 10.6074 2.94141C9.82388 2.94141 9.0598 3.18554 8.42142 3.63988C8.03904 3.91307 7.58101 4.06027 7.11106 4.06099C6.64111 4.0617 6.18263 3.9159 5.79942 3.64388L5.62442 3.51888C4.46642 2.69188 2.85742 3.51887 2.85742 4.94287V17.9999C2.85742 18.9944 3.25251 19.9483 3.95577 20.6515C4.65903 21.3548 5.61286 21.7499 6.60742 21.7499ZM9.29342 4.85988C9.67737 4.58732 10.1366 4.4409 10.6074 4.4409C11.0783 4.4409 11.5375 4.58732 11.9214 4.85988C12.5581 5.31499 13.321 5.56009 14.1036 5.56099C14.8863 5.56188 15.6497 5.31853 16.2874 4.86487L16.4624 4.73987C16.4998 4.71328 16.5437 4.69747 16.5894 4.69418C16.6352 4.69088 16.6809 4.70022 16.7217 4.72117C16.7625 4.74213 16.7967 4.7739 16.8206 4.813C16.8446 4.8521 16.8573 4.89703 16.8574 4.94287V18.9999C16.8574 19.4499 16.9654 19.8749 17.1574 20.2499H6.60742C6.01068 20.2499 5.43839 20.0128 5.01643 19.5909C4.59448 19.1689 4.35742 18.5966 4.35742 17.9999V4.94287C4.35754 4.89703 4.37027 4.8521 4.3942 4.813C4.41814 4.7739 4.45237 4.74213 4.49315 4.72117C4.53392 4.70022 4.57968 4.69088 4.62541 4.69418C4.67113 4.69747 4.71507 4.71328 4.75242 4.73987L4.92742 4.86487C5.56517 5.31853 6.32858 5.56188 7.11122 5.56099C7.89386 5.56009 8.65672 5.31499 9.29342 4.85988ZM18.3574 18.9999V14.2499H20.8574V18.9999C20.8574 19.3314 20.7257 19.6493 20.4913 19.8838C20.2569 20.1182 19.9389 20.2499 19.6074 20.2499C19.2759 20.2499 18.958 20.1182 18.7235 19.8838C18.4891 19.6493 18.3574 19.3314 18.3574 18.9999Z"
                                fill="#888EA8"
                            />
                        </svg>
                    }
                    <h2 className="text-[18px] font-semibold">New Invoice</h2>
                </div>
                <div>
                    {
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path
                                d="M5.45898 14.5465L9.60969 10.3958L13.7604 14.5465M13.7604 6.24512L9.6089 10.3958L5.45898 6.24512"
                                stroke="#E7515A"
                                stroke-width="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    }
                </div>
            </div>
            <div className="h-[1px] w-full bg-black opacity-30"></div>

            <div className="" style={{ maxWidth: '350px', margin: '80px auto' }}>
                <label className="block text-[14px] font-semibold">Select Customer</label>
                <Select options={customDropdown} onChange={handleChange} value={selectedOption} placeholder="Find or add a customer" styles={customStyles} isSearchable />
            </div>
        </div>
    );
}
