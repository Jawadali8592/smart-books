import { FC } from 'react';

interface TaxesSvgProps {
    className?: string;
}

const TaxesSvg: FC<TaxesSvgProps> = ({ className }) => {
    return (
        <svg height="20" width="20" fill="none"  className={className} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M14.5833 13.75C13.2716 13.75 11.9931 13.3373 10.9289 12.5703C9.86473 11.8033 9.06888 10.7209 8.65406 9.47642C8.23925 8.23197 8.2265 6.88855 8.61762 5.63645C9.00875 4.38435 9.78392 3.28706 10.8333 2.5H3.33333C3.11232 2.5 2.90036 2.5878 2.74408 2.74408C2.5878 2.90036 2.5 3.11232 2.5 3.33333V16.6667C2.5 16.8877 2.5878 17.0996 2.74408 17.2559C2.90036 17.4122 3.11232 17.5 3.33333 17.5H14.1667C14.3877 17.5 14.5996 17.4122 14.7559 17.2559C14.9122 17.0996 15 16.8877 15 16.6667V13.725C14.8617 13.7416 14.7226 13.75 14.5833 13.75Z"
                fill="currentColor"
                fillOpacity="0.24"
            />
            <path d="M11.6666 14.1667H5.83325M9.16659 10.8333H5.83325M17.4999 5L12.4999 10" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12.875 5.41663H12.9583" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M17.0417 9.58337H17.1251" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
            <path
                d="M15 13.3333V16.6667C15 16.8877 14.9122 17.0996 14.7559 17.2559C14.5996 17.4122 14.3877 17.5 14.1667 17.5H3.33333C3.11232 17.5 2.90036 17.4122 2.74408 17.2559C2.5878 17.0996 2.5 16.8877 2.5 16.6667V3.33333C2.5 3.11232 2.5878 2.90036 2.74408 2.74408C2.90036 2.5878 3.11232 2.5 3.33333 2.5H10.8333"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
};

export default TaxesSvg;
