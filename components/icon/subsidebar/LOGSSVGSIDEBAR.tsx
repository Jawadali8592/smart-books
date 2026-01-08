import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const LOGSSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
           
            <svg height="21" width="20" fill="none" className={className} viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M3.3335 5.95833C3.3335 4.38667 3.3335 3.60167 3.82183 3.11333C4.31016 2.625 5.09516 2.625 6.66683 2.625H13.3335C14.9052 2.625 15.6902 2.625 16.1785 3.11333C16.6668 3.60167 16.6668 4.38667 16.6668 5.95833V12.625C16.6668 14.9817 16.6668 16.1608 15.9343 16.8925C15.2027 17.625 14.0235 17.625 11.6668 17.625H8.3335C5.97683 17.625 4.79766 17.625 4.066 16.8925C3.3335 16.1608 3.3335 14.9817 3.3335 12.625V5.95833Z"
                    stroke="currentColor"
                />
                <path d="M12.5 15.1248V17.6248M7.5 15.1248V17.6248M7.5 6.7915H12.5M7.5 10.1248H12.5" stroke="#888EA8" strokeLinecap="round" />
            </svg>
        </>
    );
};

export default LOGSSVGSIDEBAR;
