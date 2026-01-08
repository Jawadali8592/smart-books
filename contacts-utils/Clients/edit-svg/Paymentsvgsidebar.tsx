import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const Paymentsvgsidebar: FC<IconMailProps> = ({ className }) => {
    return (
        <>
            <svg xmlns="http://www.w3.org/2000/svg" className={className} width="20" height="21" viewBox="0 0 20 21" fill="none">
                <path
                    d="M15.8333 5.71387H4.16667C3.24619 5.71387 2.5 6.46006 2.5 7.38053V14.8805C2.5 15.801 3.24619 16.5472 4.16667 16.5472H15.8333C16.7538 16.5472 17.5 15.801 17.5 14.8805V7.38053C17.5 6.46006 16.7538 5.71387 15.8333 5.71387Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path d="M2.5 9.04724H17.0833" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M5.83301 13.2139H7.49967" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </>
    );
};
export default Paymentsvgsidebar;
