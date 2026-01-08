import React from 'react'

export default function TransparentBtn({ onClick, text, className, type }) {
    return (
        <>
            {onClick ?
                <button
                    onClick={onClick}
                    type={type ? type : "button"}
                    className={`${className ? className : ""} px-[25px]  btn btn-outline-primary`}>
                    {text ? text : "Sumbit"}
                </button>
                :
                <button
                    type={type ? type : "button"}
                    className={`${className ? className : ""} px-[25px] btn btn-outline-primary`}>
                    {text ? text : "Sumbit"}
                </button>
            }
        </>
    )
}
