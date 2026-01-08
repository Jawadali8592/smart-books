import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const INCOMESVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
           

            <svg xmlns="http://www.w3.org/2000/svg" className={className} width="21" height="20" viewBox="0 0 21 20" fill="none">
                <g clipPath="url(#clip0_1975_22562)">
                    <path
                        d="M13.334 8.25332C13.3339 7.74299 13.1311 7.2536 12.7703 6.8927C12.4095 6.53181 11.9201 6.32896 11.4098 6.32874C10.8994 6.32885 10.4099 6.53165 10.049 6.89255C9.68813 7.25346 9.48532 7.74292 9.48521 8.25332V11.7146C9.48521 12.1146 9.35438 12.5033 9.11271 12.8221L8.47729 13.6596H13.334M10.4931 10.2462H8.47729"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M10.9056 18.9524C15.8531 18.9524 19.8639 14.9417 19.8639 9.9941C19.8639 5.04655 15.8531 1.03577 10.9056 1.03577C5.95805 1.03577 1.94727 5.04655 1.94727 9.9941C1.94727 14.9417 5.95805 18.9524 10.9056 18.9524Z"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </g>
                <defs>
                    <clipPath id="clip0_1975_22562">
                        <rect width="20" height="20" fill="white" transform="translate(0.905518 -0.00585938)" />
                    </clipPath>
                </defs>
            </svg>
        </>
    );
};

export default INCOMESVGSIDEBAR;
