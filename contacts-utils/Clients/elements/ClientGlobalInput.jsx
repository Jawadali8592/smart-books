import React from 'react';

export default function ClientGlobalInput({
    label,
    type,
    placeholder,
    name,
    register,
    required,
    requiredMessage = "This field is required",
    disabled = false,
    errors,
}) {
    return (
        <div className='flex flex-col gap-[4px]'>
            {label &&
                <label htmlFor={name || ""} className='dark:text-gray-200 text-[14px] font-[600]'>
                    {label || ""}
                </label>
            }
            <input
                className='form-input'
                id={name}
                placeholder={placeholder || label || ""}
                type={type || "text"}
                {...register(name, {
                    ...(required && { required: requiredMessage }) // Only add required if `required` is true
                })}
                disabled={disabled}
            />
            {errors?.[name] && (
                <span className="mt-[2px] text-red-500 text-[12px]">{errors[name]?.message || "This field is required"}</span>
            )}
        </div>
    );
}