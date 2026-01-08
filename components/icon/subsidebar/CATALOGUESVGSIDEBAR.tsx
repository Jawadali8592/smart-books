import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const CATALOGUESVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
           
            <svg height="21" width="20" fill="none" className={className} viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M1.66669 11.2083C1.66669 8.69417 1.66669 7.4375 2.45502 6.65583C3.24419 5.875 4.51335 5.875 7.05169 5.875H7.94835C10.4875 5.875 11.7567 5.875 12.545 6.65583C13.3334 7.43667 13.3334 8.69417 13.3334 11.2083V13.875C13.3334 16.3892 13.3334 17.6458 12.545 18.4275C11.7559 19.2083 10.4867 19.2083 7.94835 19.2083H7.05169C4.51335 19.2083 3.24335 19.2083 2.45502 18.4275C1.66669 17.6467 1.66669 16.3892 1.66669 13.875V11.2083Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M12.9483 14.2082H13.7175C15.8933 14.2082 16.9817 14.2082 17.6575 13.5248C18.3333 12.8415 18.3333 11.7415 18.3333 9.5415V7.20817C18.3333 5.00817 18.3333 3.90817 17.6575 3.22484C16.9817 2.5415 15.8933 2.5415 13.7167 2.5415H12.9475C10.7708 2.5415 9.68333 2.5415 9.0075 3.22484C8.41583 3.82234 8.34167 4.739 8.3325 6.43067M5 10.8748H7.5M5 15.0415H9.16667M8.75 3.37484L12.0833 6.2915"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default CATALOGUESVGSIDEBAR;
