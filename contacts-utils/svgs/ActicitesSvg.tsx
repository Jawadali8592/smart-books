import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const ActicitesSvg: FC<IconMailProps> = ({ className }) => {
    return (
        <>
            <svg height="21" width="20" fill="none" className={className} viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M7.49544 19.0007H12.4954C16.6621 19.0007 18.3288 17.334 18.3288 13.1673V8.16732C18.3288 4.00065 16.6621 2.33398 12.4954 2.33398H7.49544C3.32878 2.33398 1.66211 4.00065 1.66211 8.16732V13.1673C1.66211 17.334 3.32878 19.0007 7.49544 19.0007Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M6.104 12.7418L8.08734 10.1668C8.37069 9.80012 8.89569 9.73346 9.26235 10.0168L10.7874 11.2168C11.154 11.5001 11.679 11.4335 11.9624 11.0751L13.8874 8.5918"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};
export default ActicitesSvg;
