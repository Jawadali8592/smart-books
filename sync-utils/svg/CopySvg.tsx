import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const CopySvg: FC<IconMailProps> = ({ className }) => {
    return (
        <>
            <svg height="19" width="18" fill="none" className={className} viewBox="0 0 18 19" xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_1242_6095)">
                    <path
                        d="M4.5 8.34644C4.5 6.22544 4.5 5.16419 5.15925 4.50569C5.81775 3.84644 6.879 3.84644 9 3.84644H11.25C13.371 3.84644 14.4323 3.84644 15.0908 4.50569C15.75 5.16419 15.75 6.22544 15.75 8.34644V12.0964C15.75 14.2174 15.75 15.2787 15.0908 15.9372C14.4323 16.5964 13.371 16.5964 11.25 16.5964H9C6.879 16.5964 5.81775 16.5964 5.15925 15.9372C4.5 15.2787 4.5 14.2174 4.5 12.0964V8.34644Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    />
                    <path
                        d="M4.5 14.3464C3.90326 14.3464 3.33097 14.1094 2.90901 13.6874C2.48705 13.2655 2.25 12.6932 2.25 12.0964V7.59644C2.25 4.76819 2.25 3.35369 3.129 2.47544C4.008 1.59719 5.42175 1.59644 8.25 1.59644H11.25C11.8467 1.59644 12.419 1.83349 12.841 2.25545C13.2629 2.6774 13.5 3.2497 13.5 3.84644"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    />
                </g>
                <defs>
                    <clipPath id="clip0_1242_6095">
                        <rect height="18" width="18" fill="white" transform="translate(0 0.0964355)" />
                    </clipPath>
                </defs>
            </svg>
        </>
    );
};
export default CopySvg;
