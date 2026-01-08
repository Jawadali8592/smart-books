import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const MailsSvg: FC<IconMailProps> = ({ className }) => {
    return (
        <>
            <svg height="20" width="20" fill="none" className={className} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.363 4.33594C12.875 12.8479 7.11495 12.8399 2.62695 4.33594" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <path
                    d="M1.98779 5.91191V13.9119C1.98779 14.7606 2.32494 15.5745 2.92505 16.1746C3.52517 16.7747 4.3391 17.1119 5.18779 17.1119H14.7878C15.6365 17.1119 16.4504 16.7747 17.0505 16.1746C17.6506 15.5745 17.9878 14.7606 17.9878 13.9119V5.91191C17.9878 5.06323 17.6506 4.24924 17.0505 3.64912C16.4504 3.04901 15.6365 2.71191 14.7878 2.71191H5.18779C4.3391 2.71191 3.52517 3.04901 2.92505 3.64912C2.32494 4.24924 1.98779 5.06323 1.98779 5.91191Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};
export default MailsSvg;
