import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const CLIENTSSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
           

            <svg height="20" width="21" fill="none" className={className}  viewBox="0 0 21 20" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M8.08614 10.8332C9.92709 10.8332 11.4195 9.34079 11.4195 7.49984C11.4195 5.65889 9.92709 4.1665 8.08614 4.1665C6.24519 4.1665 4.75281 5.65889 4.75281 7.49984C4.75281 9.34079 6.24519 10.8332 8.08614 10.8332Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M13.9195 15.8332C13.9195 13.0715 11.3078 10.8332 8.08614 10.8332C4.86447 10.8332 2.25281 13.0715 2.25281 15.8332M13.0861 10.8332C13.6431 10.8331 14.1912 10.6935 14.6804 10.4271C15.1695 10.1607 15.5841 9.77595 15.8862 9.30804C16.1884 8.84012 16.3685 8.30395 16.41 7.74852C16.4516 7.19308 16.3533 6.63608 16.1241 6.12842C15.8949 5.62076 15.5422 5.17861 15.0982 4.84238C14.6541 4.50614 14.1329 4.28654 13.5821 4.20364C13.0313 4.12073 12.4685 4.17717 11.9452 4.36778C11.4218 4.5584 10.9546 4.87713 10.5861 5.29484"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M18.9195 15.8334C18.9195 13.0717 16.3078 10.8334 13.0862 10.8334C12.4137 10.8334 11.3337 10.5892 10.5862 9.8042"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default CLIENTSSVGSIDEBAR;
