import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const ANALYTICSSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
          

            <svg height="21" width="20" fill="none" className={className} viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M5.8335 15.2482V13.5815M10.0002 15.2482V12.7482M14.1668 15.2482V11.0815M2.0835 10.2482C2.0835 6.51654 2.0835 4.64988 3.24266 3.49071C4.40183 2.33154 6.26766 2.33154 10.0002 2.33154C13.7318 2.33154 15.5985 2.33154 16.7577 3.49071C17.9168 4.64988 17.9168 6.51571 17.9168 10.2482C17.9168 13.9799 17.9168 15.8465 16.7577 17.0057C15.5985 18.1649 13.7327 18.1649 10.0002 18.1649C6.2685 18.1649 4.40183 18.1649 3.24266 17.0057C2.0835 15.8465 2.0835 13.9807 2.0835 10.2482Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M4.99365 9.81977C6.78949 9.87977 10.862 9.60894 13.1787 5.93227M11.6603 5.48811L13.2237 5.23644C13.4137 5.21227 13.6937 5.36311 13.7628 5.54227L14.1753 6.90727"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default ANALYTICSSVGSIDEBAR;
