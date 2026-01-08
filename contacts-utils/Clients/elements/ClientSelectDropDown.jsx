import React from 'react'
import Select from 'react-select'
import { Controller } from 'react-hook-form'

export default function ClientSelectDropDown({
    name,
    control,
    options = [],
    label,
    placeholder,
    disabled = false,
    isSearchable = false,
}) {
    const customStyles = {
        control: (provided, state) => ({
            ...provided,
            backgroundColor: 'var(--tw-bg-opacity) && rgb(0 0 0 / var(--tw-bg-opacity))', // black in dark mode
            borderColor: state.isFocused ? '#374151' : '#4B5563',
            '&:hover': {
                borderColor: '#374151'
            }
        }),
        menu: (provided) => ({
            ...provided,
            backgroundColor: 'black',
        }),
        option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected 
                ? '#374151' 
                : state.isFocused 
                ? '#1F2937' 
                : 'black',
            color: 'white',
            '&:hover': {
                backgroundColor: '#1F2937'
            }
        }),
        singleValue: (provided) => ({
            ...provided,
            color: 'white'
        }),
        placeholder: (provided) => ({
            ...provided,
            color: '#9CA3AF'
        }),
        input: (provided) => ({
            ...provided,
            color: 'white'
        })
    }

    return (
        <div className='flex flex-col gap-[5px]'>
            <label htmlFor={name || ""} className='dark:text-gray-200 text-[14px] font-[600]'>
                {label || " "}
            </label>
            <Controller
                name={name}
                control={control}
                render={({ field }) => (
                    <Select
                        isSearchable={isSearchable}
                        id={name}
                        placeholder={placeholder || ""}
                        isDisabled={disabled}
                        {...field}
                        options={options || []}
                        styles={customStyles}
                        className="dark:text-white"
                    />
                )}
            />
        </div>
    )
}