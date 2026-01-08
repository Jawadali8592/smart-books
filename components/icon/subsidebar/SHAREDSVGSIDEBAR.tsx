import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const SHAREDSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
           

            <svg height="21" width="20" fill="none" className={className} viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M3.67256 10.1048L7.49756 6.27982V8.32982L8.21422 8.43815C11.8059 8.94648 14.2392 10.8298 15.6309 13.7132C13.6976 12.3465 11.2976 11.6882 8.33089 11.6882H7.49756V13.9298M9.16423 12.5382C12.8892 12.7132 15.5559 14.0548 17.4976 16.7715C16.6642 12.6048 14.1642 8.43815 8.33089 7.60482V4.27148L2.49756 10.1048L8.33089 15.9382V12.5215C8.60589 12.5215 8.88089 12.5298 9.16423 12.5382Z"
                    fill="currentColor"
                />
            </svg>
        </>
    );
};

export default SHAREDSVGSIDEBAR;
