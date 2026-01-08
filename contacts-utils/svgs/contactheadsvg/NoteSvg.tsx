import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const NoteSvg: FC<IconMailProps> = ({ className }) => {
    return (
        <>
            <svg height="15" width="15" fill="none" className={className} viewBox="0 0 15 15" xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_2681_15010)">
                    <path
                        d="M12.5436 4.45417L6.97865 10.0191C6.42448 10.5733 4.77946 10.83 4.41196 10.4625C4.04446 10.095 4.2953 8.44997 4.84946 7.89581L10.4203 2.32498C10.5577 2.1751 10.724 2.05462 10.9093 1.9708C11.0945 1.88697 11.2948 1.84153 11.4981 1.83725C11.7013 1.83297 11.9034 1.86992 12.092 1.94588C12.2806 2.02183 12.4518 2.13523 12.5954 2.2792C12.7389 2.42316 12.8519 2.59472 12.9273 2.78352C13.0027 2.97233 13.0392 3.17446 13.0343 3.37772C13.0295 3.58098 12.9835 3.78118 12.8992 3.96618C12.8148 4.15118 12.6939 4.3172 12.5436 4.45417Z"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M6.54712 3.05371H3.63045C3.01161 3.05371 2.41816 3.29954 1.98057 3.73713C1.54299 4.17471 1.29712 4.7682 1.29712 5.38704V11.2204C1.29712 11.8392 1.54299 12.4327 1.98057 12.8703C2.41816 13.3079 3.01161 13.5537 3.63045 13.5537H10.0471C11.3363 13.5537 11.7971 12.5037 11.7971 11.2204V8.30371"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </g>
                <defs>
                    <clipPath id="clip0_2681_15010">
                        <rect height="14" width="14" fill="white" transform="translate(0.130371 0.720703)" />
                    </clipPath>
                </defs>
            </svg>
        </>
    );
};
export default NoteSvg;
