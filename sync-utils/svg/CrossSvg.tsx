import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const CrossSvg: FC<IconMailProps> = ({ className }) => {
    return (
        <>
            <svg height="25" width="25" fill="none" className={className} viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M6.78125 18.1686L12.0243 12.9256L17.2673 18.1686M17.2673 7.68262L12.0233 12.9256L6.78125 7.68262"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                />
            </svg>
        </>
    );
};
export default CrossSvg;
