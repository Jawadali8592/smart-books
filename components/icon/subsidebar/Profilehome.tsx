import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const Profilehome: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
            <svg xmlns="http://www.w3.org/2000/svg" className={className} width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                    d="M10.1337 9.05829C10.0504 9.04996 9.95037 9.04996 9.85871 9.05829C7.87541 8.99163 6.30042 7.36663 6.30042 5.36663C6.30042 3.32496 7.95041 1.66663 10.0004 1.66663C12.042 1.66663 13.7004 3.32496 13.7004 5.36663C13.692 7.36663 12.117 8.99163 10.1337 9.05829Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M5.96721 12.1334C3.95055 13.4834 3.95055 15.6834 5.96721 17.025C8.25888 18.5584 12.0172 18.5584 14.3089 17.025C16.3255 15.675 16.3255 13.475 14.3089 12.1334C12.0255 10.6084 8.26721 10.6084 5.96721 12.1334Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default Profilehome;
