import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const TODOSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
       

            <svg height="21" width="21" className={className} fill="none" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M9.53666 4.19434H3.6581C3.21265 4.19434 2.78544 4.36993 2.47046 4.68249C2.15547 4.99505 1.97852 5.41898 1.97852 5.861V17.5277C1.97852 17.9697 2.15547 18.3936 2.47046 18.7062C2.78544 19.0187 3.21265 19.1943 3.6581 19.1943H15.4152C15.8607 19.1943 16.2879 19.0187 16.6029 18.7062C16.9178 18.3936 17.0948 17.9697 17.0948 17.5277V11.6943"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                />
                <path
                    d="M15.8354 2.94452C16.1695 2.613 16.6226 2.42676 17.0951 2.42676C17.5676 2.42676 18.0207 2.613 18.3548 2.94452C18.6889 3.27605 18.8766 3.72568 18.8766 4.19452C18.8766 4.66337 18.6889 5.113 18.3548 5.44452L10.3768 13.3612L7.01758 14.1945L7.85737 10.8612L15.8354 2.94452Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                />
            </svg>
        </>
    );
};

export default TODOSVGSIDEBAR;
