import React from 'react';

const AssetsSvg = ({ className }) => {
    return (
        <>
            <svg height="21" width="21" fill="none" className={className} viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M9.92578 1.53516L18.0508 5.59766V15.7539L9.92578 19.8066L1.80078 15.7539V5.59766L9.92578 1.53516ZM16.0293 5.98828L9.92578 2.94141L7.57227 4.11328L13.6367 7.17969L16.0293 5.98828ZM9.92578 9.03516L12.25 7.88281L6.17578 4.81641L3.82227 5.98828L9.92578 9.03516ZM3.05078 7.00391V14.9727L9.30078 18.0977V10.1289L3.05078 7.00391ZM10.5508 18.0977L16.8008 14.9727V7.00391L10.5508 10.1289V18.0977Z"
                    fill="currentColor"
                />
            </svg>
        </>
    );
};

export default AssetsSvg;
