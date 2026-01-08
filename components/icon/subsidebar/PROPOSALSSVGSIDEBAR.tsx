import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const PROPOSALSSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
            
            <svg height="23" width="22" fill="none" className={className} viewBox="0 0 22 23" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M19.9375 5.4375H2.0625V4.0625C2.0625 3.30625 2.68125 2.6875 3.4375 2.6875H18.5625C19.3188 2.6875 19.9375 3.30625 19.9375 4.0625V5.4375Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeMiterlimit="10"
                />
                <path
                    d="M17.875 15.75H4.125C3.36875 15.75 2.75 15.1313 2.75 14.375V5.4375H19.25V14.375C19.25 15.1313 18.6313 15.75 17.875 15.75Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeMiterlimit="10"
                />
                <path d="M6.1875 21.25L11 15.75V20.5625" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" />
                <path d="M15.8125 21.25L11 15.75" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" />
                <path
                    d="M8.9375 13C10.4563 13 11.6875 11.7688 11.6875 10.25C11.6875 8.73122 10.4563 7.5 8.9375 7.5C7.41872 7.5 6.1875 8.73122 6.1875 10.25C6.1875 11.7688 7.41872 13 8.9375 13Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeMiterlimit="10"
                />
                <path d="M8.9375 7.5V10.25H11.6875" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" />
                <path d="M13.75 8.875H15.8125" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" />
                <path d="M13.75 11.625H15.8125" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" />
            </svg>
        </>
    );
};

export default PROPOSALSSVGSIDEBAR;
