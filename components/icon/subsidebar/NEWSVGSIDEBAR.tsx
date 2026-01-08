import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const NEWSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
           
            <svg height="20" width="21" fill="none" className={className} viewBox="0 0 21 20" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M15.8803 6.31189C15.8031 6.23289 15.6976 6.1878 15.5871 6.18655C15.4766 6.1853 15.3702 6.22799 15.2912 6.30522L8.78616 12.8111L5.88032 9.90606C5.80174 9.83016 5.69649 9.78816 5.58724 9.78911C5.47799 9.79006 5.37349 9.83388 5.29623 9.91113C5.21898 9.98838 5.17516 10.0929 5.17421 10.2021C5.17326 10.3114 5.21526 10.4166 5.29116 10.4952L8.49116 13.6952C8.56929 13.7733 8.67526 13.8172 8.78574 13.8172C8.89623 13.8172 9.00219 13.7733 9.08032 13.6952L15.8803 6.89522C15.9567 6.81734 15.9994 6.71262 15.9994 6.60356C15.9994 6.49449 15.9567 6.38978 15.8803 6.31189Z"
                    fill="currentColor"
                />
            </svg>
        </>
    );
};

export default NEWSVGSIDEBAR;
