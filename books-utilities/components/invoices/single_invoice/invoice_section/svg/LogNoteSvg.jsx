import React from 'react';

const LogNoteSvg = ({ className }) => {
    return (
        <>
            <svg height="15" width="15" fill="none"   className={className} viewBox="0 0 15 15" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.0918 3.66882H12.2585V13.5855H4.0918V3.66882Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="0.3" />
                <path
                    d="M10.5085 3.66882V1.91882H2.63346C2.55611 1.91882 2.48192 1.94955 2.42722 2.00425C2.37253 2.05895 2.3418 2.13314 2.3418 2.21049V11.8355H4.0918M6.42513 7.16882H9.92513M6.42513 9.50216H9.92513"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="0.3"
                />
            </svg>
        </>
    );
};

export default LogNoteSvg;
