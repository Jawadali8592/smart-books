import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const INVENTORYSVG: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
            <svg xmlns="http://www.w3.org/2000/svg" className={className} width="21" height="21" viewBox="0 0 21 21" fill="none">
                <g clipPath="url(#clip0_1975_22406)">
                    <path
                        d="M18.4055 5.95251V15.6192C18.4055 16.7275 17.5139 17.6192 16.4055 17.6192H5.40552C4.29718 17.6192 3.40552 16.7275 3.40552 15.6192V5.95251"
                        stroke="#888EA8"
                        stroke-miterlimit="10"
                        strokeLinecap="round"
                    />
                    <path
                        d="M18.7383 2.61914H3.07161C2.71799 2.61914 2.37885 2.75962 2.12881 3.00966C1.87876 3.25971 1.73828 3.59885 1.73828 3.95247V4.61914C1.73828 4.79424 1.77277 4.96762 1.83978 5.12939C1.90678 5.29115 2.00499 5.43814 2.12881 5.56195C2.37885 5.812 2.71799 5.95247 3.07161 5.95247H18.7383C19.0919 5.95247 19.431 5.812 19.6811 5.56195C19.9311 5.3119 20.0716 4.97276 20.0716 4.61914V3.95247C20.0716 3.77738 20.0371 3.604 19.9701 3.44223C19.9031 3.28046 19.8049 3.13348 19.6811 3.00966C19.5573 2.88585 19.4103 2.78764 19.2485 2.72063C19.0868 2.65363 18.9134 2.61914 18.7383 2.61914Z"
                        stroke="#888EA8"
                        stroke-miterlimit="10"
                    />
                    <path d="M7.57275 9.28552H14.2394" stroke="currentColor" stroke-miterlimit="10" strokeLinecap="round" />
                </g>
                <defs>
                    <clipPath id="clip0_1975_22406">
                        <rect width="20" height="20" fill="white" transform="translate(0.905518 0.119141)" />
                    </clipPath>
                </defs>
            </svg>
        </>
    );
};

export default INVENTORYSVG;
