import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const PHONESVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
          

            <svg height="21" width="20" className={className} fill="none" viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M12.7084 2.7915H7.29169C5.91098 2.7915 4.79169 3.91079 4.79169 5.2915V15.7082C4.79169 17.0889 5.91098 18.2082 7.29169 18.2082H12.7084C14.0891 18.2082 15.2084 17.0889 15.2084 15.7082V5.2915C15.2084 3.91079 14.0891 2.7915 12.7084 2.7915Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path d="M9.16669 15.2915H10.8334" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
        </>
    );
};

export default PHONESVGSIDEBAR;
