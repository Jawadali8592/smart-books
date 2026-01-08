import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const STAFFSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
           
 
            <svg height="21" width="21" fill="none" className={className} viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M17.2529 9.61393V5.86393L13.5029 1.69727H4.75289C4.53188 1.69727 4.31991 1.78506 4.16363 1.94134C4.00735 2.09762 3.91956 2.30959 3.91956 2.5306V17.5306C3.91956 17.7516 4.00735 17.9636 4.16363 18.1199C4.31991 18.2761 4.53188 18.3639 4.75289 18.3639H8.91956"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M14.7528 15.0306C15.6733 15.0306 16.4195 14.2844 16.4195 13.3639C16.4195 12.4435 15.6733 11.6973 14.7528 11.6973C13.8324 11.6973 13.0862 12.4435 13.0862 13.3639C13.0862 14.2844 13.8324 15.0306 14.7528 15.0306Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M18.0862 18.3639C18.0862 17.4799 17.735 16.632 17.1099 16.0069C16.4848 15.3818 15.6369 15.0306 14.7529 15.0306C13.8688 15.0306 13.021 15.3818 12.3959 16.0069C11.7707 16.632 11.4196 17.4799 11.4196 18.3639M13.0862 1.69727V5.86393H17.2529"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default STAFFSVGSIDEBAR;
