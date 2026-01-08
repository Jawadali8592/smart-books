import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const EXPENSESSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
            <svg xmlns="http://www.w3.org/2000/svg" className={className} width="21" height="21" viewBox="0 0 21 21" fill="none">
                <path
                    d="M2.57227 10.6192C2.57227 7.47668 2.57227 5.90501 3.54893 4.92918C4.5256 3.95335 6.09643 3.95251 9.23893 3.95251H12.5723C15.7148 3.95251 17.2864 3.95251 18.2623 4.92918C19.2381 5.90585 19.2389 7.47668 19.2389 10.6192C19.2389 13.7617 19.2389 15.3333 18.2623 16.3092C17.2856 17.285 15.7148 17.2858 12.5723 17.2858H9.23893C6.09643 17.2858 4.52477 17.2858 3.54893 16.3092C2.5731 15.3325 2.57227 13.7617 2.57227 10.6192Z"
                    stroke="currentColor"
                />
                <path d="M9.23893 13.9525H5.9056M12.5723 13.9525H11.3223M2.57227 8.95251H19.2389" stroke="#888EA8" strokeLinecap="round" />
            </svg>
        </>
    );
};

export default EXPENSESSVGSIDEBAR;
