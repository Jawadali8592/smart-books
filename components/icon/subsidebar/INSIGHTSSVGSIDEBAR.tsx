import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const INSIGHTSSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
       

            <svg height="21" width="20" fill="none" className={className} viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M17.5 18.3623H3.16667C2.98986 18.3623 2.82029 18.2921 2.69526 18.167C2.57024 18.042 2.5 17.8724 2.5 17.6956V3.3623M5 12.529L8.33333 9.19564L11.6667 12.529L17.5 6.69564"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default INSIGHTSSVGSIDEBAR;
