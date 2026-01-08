import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const INVOICESVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
            
            <svg height="21" width="21" fill="none" className={className} viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M12.9974 6.2181H7.9974M12.9974 9.55143H7.9974M12.9974 12.8848H9.66406M4.66406 2.88477H16.3307V17.8848L15.4707 17.1481C15.1687 16.8892 14.784 16.7469 14.3861 16.7469C13.9883 16.7469 13.6036 16.8892 13.3016 17.1481L12.4416 17.8848L11.5824 17.1481C11.2803 16.889 10.8954 16.7466 10.4974 16.7466C10.0994 16.7466 9.71452 16.889 9.4124 17.1481L8.55323 17.8848L7.69323 17.1481C7.39117 16.8892 7.00647 16.7469 6.60865 16.7469C6.21082 16.7469 5.82612 16.8892 5.52406 17.1481L4.66406 17.8848V2.88477Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default INVOICESVGSIDEBAR;
