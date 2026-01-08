import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const CALENDERSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
           

            <svg height="21" width="21" fill="none" className={className} viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M16.256 3.99219H4.49892C3.57131 3.99219 2.81934 4.73838 2.81934 5.65885V17.3255C2.81934 18.246 3.57131 18.9922 4.49892 18.9922H16.256C17.1836 18.9922 17.9356 18.246 17.9356 17.3255V5.65885C17.9356 4.73838 17.1836 3.99219 16.256 3.99219Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                />
                <path d="M13.7373 2.3252V5.65853" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                <path d="M7.01758 2.3252V5.65853" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                <path d="M2.81934 8.99219H17.9356" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
        </>
    );
};

export default CALENDERSVGSIDEBAR;
