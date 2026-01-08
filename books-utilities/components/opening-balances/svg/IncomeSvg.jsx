import React from 'react';

const IncomeSvg = ({ className }) => {
    return (
        <>
            <svg height="21" width="21" fill="none" className={className} viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M2.21753 10.3633C2.21753 7.22078 2.21753 5.64911 3.1942 4.67328C4.17086 3.69744 5.7417 3.69661 8.8842 3.69661H12.2175C15.36 3.69661 16.9317 3.69661 17.9075 4.67328C18.8834 5.64994 18.8842 7.22078 18.8842 10.3633C18.8842 13.5058 18.8842 15.0774 17.9075 16.0533C16.9309 17.0291 15.36 17.0299 12.2175 17.0299H8.8842C5.7417 17.0299 4.17003 17.0299 3.1942 16.0533C2.21836 15.0766 2.21753 13.5058 2.21753 10.3633Z"
                    stroke="currentColor"
                />
                <path d="M8.8842 13.6966H5.55086M12.2175 13.6966H10.9675M2.21753 8.69661H18.8842" opacity="0.5" stroke="currentColor" strokeLinecap="round" />
            </svg>
        </>
    );
};

export default IncomeSvg;
