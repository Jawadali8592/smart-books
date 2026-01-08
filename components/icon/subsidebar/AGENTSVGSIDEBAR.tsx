import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const AGENTSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
           

            <svg height="21" width="20" fill="none" className={className} viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M10 3.60938C7.59063 3.60938 5.625 5.575 5.625 7.98438C5.625 9.49062 6.39375 10.8281 7.55875 11.6175C5.32938 12.5737 3.75 14.7863 3.75 17.3594H5C5 14.5906 7.23125 12.3594 10 12.3594C12.7688 12.3594 15 14.5906 15 17.3594H16.25C16.25 14.7863 14.6706 12.5744 12.4412 11.6169C13.036 11.2156 13.5233 10.6747 13.8604 10.0414C14.1975 9.40811 14.3742 8.70181 14.375 7.98438C14.375 5.575 12.4094 3.60938 10 3.60938ZM10 4.85938C11.7331 4.85938 13.125 6.25125 13.125 7.98438C13.125 9.7175 11.7331 11.1094 10 11.1094C8.26687 11.1094 6.875 9.7175 6.875 7.98438C6.875 6.25125 8.26687 4.85938 10 4.85938Z"
                    fill="currentColor"
                />
            </svg>
        </>
    );
};

export default AGENTSVGSIDEBAR;
