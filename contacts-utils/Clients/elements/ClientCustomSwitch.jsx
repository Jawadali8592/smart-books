import React from 'react';
import { Controller } from 'react-hook-form';

const ClientCustomSwitch = ({
    control,
    name,
    label,
    disabled = false, // Default to false if no disabled prop is provided
    labelPosition = "left", // Default to "right", can also be "left"
}) => {
    return (
        (<Controller
            name={name}
            control={control}
            render={({ field }) => (
                <div className="flex items-center select-none">
                    {/* Conditionally render label based on labelPosition */}
                    {labelPosition === "left" && (
                        (<label htmlFor={name} className="dark:text-gray-200 mt-[1px] text-[14px] font-[600] cursor-pointer mr-2 text-sm text-gray-700">{label || ""}</label>) // Add your label text here
                    )}

                    <div className="flex justify-center items-center ltr:rounded-r-md rtl:rounded-l-md font-semibold">
                        <label className="w-7 h-4 relative cursor-pointer mb-0">
                            <input
                                type="checkbox"
                                className="peer absolute w-full h-full opacity-0 z-10 focus:ring-0 focus:outline-none cursor-pointer"
                                id={name}
                                checked={field.value}  // Use field.value for controlling the checkbox state
                                onChange={(e) => field.onChange(e.target.checked)} // Update field value on change
                                disabled={disabled} // Apply the disabled state to the checkbox
                            />
                            <span className="rounded-full border border-[#adb5bd] bg-white peer-checked:bg-primary peer-checked:border-primary dark:bg-dark block h-full before:absolute ltr:before:left-0.5 rtl:before:right-0.5 ltr:peer-checked:before:left-3.5 rtl:peer-checked:before:right-3.5 peer-checked:before:bg-white before:bg-[#adb5bd] dark:before:bg-white-dark before:bottom-[2px] before:w-3 before:h-3 before:rounded-full before:transition-all before:duration-300"></span>
                        </label>
                    </div>

                    {/* Conditionally render label based on labelPosition */}
                    {labelPosition === "right" && (
                        (<label htmlFor={name} className="dark:text-gray-200 mt-[1px] text-[14px] font-[600] cursor-pointer ml-2 text-sm text-gray-700">{label || ""}</label>) // Add your label text here
                    )}
                </div>
            )}
        />)
    );
};

export default ClientCustomSwitch;
