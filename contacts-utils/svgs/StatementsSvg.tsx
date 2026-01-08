import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const StatementsSvg: FC<IconMailProps> = ({ className }) => {
    return (
        <>
            <svg height="20" width="20" fill="none" className={className} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_2663_7190)">
                    <path d="M7.18311 0.3125H17.1831V19.6875H2.80811V4.6875L7.18311 0.3125Z" stroke="currentColor" strokeMiterlimit="10" />
                    <path d="M2.80811 4.6875H7.18311V0.3125" stroke="currentColor" strokeMiterlimit="10" />
                    <path d="M9.99561 4.375H14.3706" stroke="currentColor" strokeMiterlimit="10" />
                    <path d="M5.62061 7.5H14.3706" stroke="currentColor" strokeMiterlimit="10" />
                    <path d="M5.62061 10.625H14.3706" stroke="currentColor" strokeMiterlimit="10" />
                    <path d="M5.62061 13.75H14.3706" stroke="currentColor" strokeMiterlimit="10" />
                    <path d="M5.62061 16.875H14.3706" stroke="currentColor" strokeMiterlimit="10" />
                </g>
                <defs>
                    <clipPath id="clip0_2663_7190">
                        <rect height="20" width="20" fill="white" transform="translate(-0.00439453)" />
                    </clipPath>
                </defs>
            </svg>
        </>
    );
};
export default StatementsSvg;
