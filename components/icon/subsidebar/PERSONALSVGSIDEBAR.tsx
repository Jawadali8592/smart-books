import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const PERSONALSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
           
            <svg height="21" width="21" fill="none" className={className} viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M17.8335 13.1587C17.8335 13.6007 17.6579 14.0246 17.3453 14.3372C17.0328 14.6498 16.6089 14.8254 16.1668 14.8254H6.16683L2.8335 18.1587V4.82536C2.8335 4.38333 3.00909 3.95941 3.32165 3.64685C3.63421 3.33429 4.05814 3.15869 4.50016 3.15869H16.1668C16.6089 3.15869 17.0328 3.33429 17.3453 3.64685C17.6579 3.95941 17.8335 4.38333 17.8335 4.82536V13.1587Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                />
            </svg>
        </>
    );
};

export default PERSONALSVGSIDEBAR;
