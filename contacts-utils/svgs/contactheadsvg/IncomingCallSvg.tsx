import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const IncomingCallSvg: FC<IconMailProps> = ({ className }) => {
    return (
        <>
            <svg height="16" width="16" fill="none" className={className} viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_2681_14939)">
                    <path d="M9.57397 1.42383C9.57397 1.42383 10.9592 1.54975 12.7221 3.31272C14.4851 5.07568 14.611 6.46087 14.611 6.46087" stroke="currentColor" strokeLinecap="round" />
                    <path d="M9.70435 3.65039C9.70435 3.65039 10.3277 3.82848 11.2626 4.76343C12.1976 5.69839 12.3757 6.32169 12.3757 6.32169" stroke="currentColor" strokeLinecap="round" />
                    <path
                        d="M7.07929 3.51229L7.48791 4.24451C7.85669 4.90529 7.70866 5.77213 7.12783 6.35295C7.12783 6.35295 6.42339 7.05751 7.70067 8.33483C8.97756 9.61172 9.68255 8.90767 9.68255 8.90767C10.2634 8.32684 11.1302 8.17881 11.791 8.54759L12.5232 8.95622C13.521 9.51306 13.6388 10.9123 12.7618 11.7894C12.2348 12.3164 11.5892 12.7265 10.8755 12.7535C9.67411 12.7991 7.6338 12.4951 5.58713 10.4484C3.54047 8.4017 3.23641 6.3614 3.28196 5.15998C3.30901 4.44631 3.71908 3.8007 4.24608 3.2737C5.12313 2.39666 6.52242 2.5145 7.07929 3.51229Z"
                        stroke="currentColor"
                        strokeLinecap="round"
                    />
                </g>
                <defs>
                    <clipPath id="clip0_2681_14939">
                        <rect height="15.1111" width="15.1111" fill="white" transform="translate(0.759277 0.165039)" />
                    </clipPath>
                </defs>
            </svg>
        </>
    );
};
export default IncomingCallSvg;
