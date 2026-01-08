import React from 'react';

const OpeningBalanceSvg = ({ className }) => {
    return (
        <>
            <svg height="25" width="24" fill="none" className={className} viewBox="0 0 24 25" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M2 12.6646C2 8.89331 2 7.0077 3.17157 5.83612C4.34315 4.66455 6.22876 4.66455 10 4.66455H14C17.7712 4.66455 19.6569 4.66455 20.8284 5.83612C22 7.0077 22 8.89331 22 12.6646C22 16.4358 22 18.3214 20.8284 19.4929C19.6569 20.6645 17.7712 20.6645 14 20.6645H10C6.22876 20.6645 4.34315 20.6645 3.17157 19.4929C2 18.3214 2 16.4358 2 12.6646Z"
                    stroke="currentColor"
                />
                <path d="M10 16.6646H6" opacity="0.5" stroke="currentColor" strokeLinecap="round" />
                <path d="M14 16.6646H12.5" opacity="0.5" stroke="currentColor" strokeLinecap="round" />
                <path d="M2 10.6646H22" opacity="0.5" stroke="currentColor" strokeLinecap="round" />
            </svg>
        </>
    );
};

export default OpeningBalanceSvg;
