'use client';
import React from 'react';

export default function Dynamic_btn({ onClick, disabled = null, text, className, type, loading = null, icon, hidetext }) {
    const loader_svg = (
        <>
            <div className="mr-1">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    className="inline-block shrink-0 animate-[spin_2s_linear_infinite] align-middle ltr:mr-2 rtl:ml-2"
                    viewBox="0 0 24 24"
                >
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path>
                </svg>
            </div>
        </>
    );
    return (
        <>
            {onClick ? (
                <button
                    onClick={onClick}
                    disabled={disabled ? disabled : false}
                    type={type ? type : 'button'}
                    className={`${className ? className : 'flex items-center gap-2 rounded-[7px] bg-[#4361EE] px-[20px] py-[10px] font-[400] text-[#FFF]'} ${
                        disabled || loading ? 'cursor-not-allowed' : ''
                    }`}
                >
                    {loading ? loader_svg : <>{icon ? icon : <></>}</>}
                    {text ? text : hidetext ? <></> : 'Submit'}
                </button>
            ) : (
                <button
                    type={type ? type : 'button'}
                    disabled={disabled ? disabled : false}
                    className={`${className ? className : 'flex items-center gap-2 rounded-[7px] bg-[#4361EE] px-[20px] py-[10px] font-[400] text-[#FFF]'} ${
                        disabled || loading ? 'cursor-not-allowed' : ''
                    }`}
                >
                    {loading ? loader_svg : <>{icon ? icon : <></>}</>}
                    {text ? text : hidetext ? <></> : 'Submit'}
                </button>
            )}
        </>
    );
}
