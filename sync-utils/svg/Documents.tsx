import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const Documents: FC<IconMailProps> = ({ className }) => {
    return (
        <>
  

            <svg xmlns="http://www.w3.org/2000/svg" className={className} width="21" height="21" viewBox="0 0 21 21" fill="none">
                <g clipPath="url(#clip0_910_2516)">
                    <path
                        d="M1.48926 17.8739V2.8739C1.48926 2.43187 1.66485 2.00795 1.97741 1.69539C2.28997 1.38283 2.7139 1.20723 3.15592 1.20723H18.1559C18.598 1.20723 19.0219 1.38283 19.3344 1.69539C19.647 2.00795 19.8226 2.43187 19.8226 2.8739V17.8739C19.8226 18.3159 19.647 18.7399 19.3344 19.0524C19.0219 19.365 18.598 19.5406 18.1559 19.5406H3.15592C2.7139 19.5406 2.28997 19.365 1.97741 19.0524C1.66485 18.7399 1.48926 18.3159 1.48926 17.8739Z"
                        stroke="currentColor"
                    />
                    <path
                        d="M13.1556 6.20723H16.4889M13.1556 13.2906H16.4889M13.1556 15.7906H16.4889M4.82227 6.20723H6.48893M6.48893 6.20723H8.1556M6.48893 6.20723V4.54057M6.48893 6.20723V7.8739M5.3106 15.7189L6.48893 14.5406M6.48893 14.5406L7.6681 13.3622M6.48893 14.5406L5.3106 13.3622M6.48893 14.5406L7.6681 15.7189"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </g>
                <defs>
                    <clipPath id="clip0_910_2516">
                        <rect width="20" height="20" fill="white" transform="translate(0.65625 0.373901)" />
                    </clipPath>
                </defs>
            </svg>
        </>
    );
};
export default Documents;
