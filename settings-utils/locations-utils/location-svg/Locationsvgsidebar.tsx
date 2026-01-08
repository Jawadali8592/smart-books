import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const Locationsvgsidebar: FC<IconMailProps> = ({ className }) => {
    return (
        <>
    
            <svg xmlns="http://www.w3.org/2000/svg" className={className} width="21" height="20" viewBox="0 0 21 20" fill="none">
                <path
                    d="M18.0001 2.5L12.5834 17.5C12.5468 17.5798 12.4881 17.6474 12.4143 17.6948C12.3404 17.7422 12.2545 17.7674 12.1667 17.7674C12.079 17.7674 11.993 17.7422 11.9192 17.6948C11.8453 17.6474 11.7866 17.5798 11.7501 17.5L8.83339 11.6667L3.00006 8.75C2.92027 8.71344 2.85266 8.65474 2.80526 8.58088C2.75786 8.50701 2.73267 8.4211 2.73267 8.33333C2.73267 8.24557 2.75786 8.15965 2.80526 8.08579C2.85266 8.01193 2.92027 7.95323 3.00006 7.91667L18.0001 2.5Z"
                    stroke="currentColor"
                    stroke-width="1.66667"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};
export default Locationsvgsidebar;
