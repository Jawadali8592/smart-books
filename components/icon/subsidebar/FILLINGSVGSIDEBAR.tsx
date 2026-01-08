import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const FILLINGSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
            
            <svg height="20" width="21" fill="none" className={className} viewBox="0 0 21 20" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.9978 10H17.3311" stroke="#888EA8" strokeLinecap="round" strokeLinejoin="round" />
                <path
                    d="M15.6645 1.6665H5.66447C4.74399 1.6665 3.9978 2.4127 3.9978 3.33317V16.6665C3.9978 17.587 4.74399 18.3332 5.66447 18.3332H15.6645C16.5849 18.3332 17.3311 17.587 17.3311 16.6665V3.33317C17.3311 2.4127 16.5849 1.6665 15.6645 1.6665Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path d="M8.9978 5H12.3311M8.9978 13.3333H12.3311" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </>
    );
};

export default FILLINGSVGSIDEBAR;
