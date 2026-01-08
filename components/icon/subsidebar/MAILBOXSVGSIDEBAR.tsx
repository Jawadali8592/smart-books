import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const MAILBOXSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
          

            <svg height="20" width="21" fill="none" className={className} viewBox="0 0 21 20" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M3.9196 3.3335H17.2529C18.1696 3.3335 18.9196 4.0835 18.9196 5.00016V15.0002C18.9196 15.9168 18.1696 16.6668 17.2529 16.6668H3.9196C3.00293 16.6668 2.25293 15.9168 2.25293 15.0002V5.00016C2.25293 4.0835 3.00293 3.3335 3.9196 3.3335Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path d="M18.9196 5L10.5863 10.8333L2.25293 5" stroke="#888EA8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </>
    );
};

export default MAILBOXSVGSIDEBAR;
