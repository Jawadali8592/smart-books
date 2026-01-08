import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const CONVERSATINSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
            
            <svg height="20" width="21" fill="none" className={className} viewBox="0 0 21 20" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M18.0862 12.5C18.0862 12.942 17.9106 13.366 17.5981 13.6785C17.2855 13.9911 16.8616 14.1667 16.4196 14.1667H6.41958L3.08624 17.5V4.16667C3.08624 3.72464 3.26184 3.30072 3.5744 2.98816C3.88696 2.67559 4.31088 2.5 4.75291 2.5H16.4196C16.8616 2.5 17.2855 2.67559 17.5981 2.98816C17.9106 3.30072 18.0862 3.72464 18.0862 4.16667V12.5Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default CONVERSATINSVGSIDEBAR;
