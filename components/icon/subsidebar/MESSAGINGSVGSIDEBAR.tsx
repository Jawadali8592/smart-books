import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const MESSAGINGSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
          

            <svg xmlns="http://www.w3.org/2000/svg" className={className} width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                    d="M10 9.16667V8.75M13.3334 9.16667V8.75M6.66669 9.16667V8.75M2.88669 14.0233C1.66669 13.0475 1.66669 12.3092 1.66669 9.16667C1.66669 6.02417 1.66669 4.4525 2.88669 3.47667C4.10835 2.5 6.07169 2.5 10 2.5C13.9284 2.5 15.8925 2.5 17.1125 3.47667C18.3325 4.45333 18.3334 6.02417 18.3334 9.16667C18.3334 12.3092 18.3334 13.0475 17.1125 14.0233C15.8934 15 13.9284 15 10 15C7.90835 15 6.83335 16.4483 5.00002 17.5V14.8233C4.08835 14.6875 3.41752 14.4483 2.88669 14.0233Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default MESSAGINGSVGSIDEBAR;
