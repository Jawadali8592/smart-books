import React from 'react';

const EmojisSvg = ({ className }) => {
    return (
        <>
            <svg height="15" width="15" fill="none" className={className} viewBox="0 0 15 15" xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_4072_28006)">
                    <path
                        d="M7.45638 12.9175C10.678 12.9175 13.2897 10.3059 13.2897 7.08419C13.2897 3.86253 10.678 1.25085 7.45638 1.25085C4.23472 1.25085 1.62305 3.86253 1.62305 7.08419C1.62305 10.3059 4.23472 12.9175 7.45638 12.9175Z"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M5.12305 8.83386C5.39473 9.1961 5.74701 9.49011 6.15201 9.69261C6.557 9.89511 7.00358 10.0005 7.45638 10.0005C7.90918 10.0005 8.35576 9.89511 8.76075 9.69261C9.16575 9.49011 9.51803 9.1961 9.78971 8.83386M5.1283 5.33386H5.12305M9.78971 5.33386H9.78446"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </g>
                <defs>
                    <clipPath id="clip0_4072_28006">
                        <rect height="14" width="14" fill="white" transform="translate(0.455078 0.0838623)" />
                    </clipPath>
                </defs>
            </svg>
        </>
    );
};

export default EmojisSvg;
