import { FC } from 'react';

interface IconSideBarExpensesProps {
    className?: string;
}

const IconSideBarExpenses: FC<IconSideBarExpensesProps> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" className={className}>
            <path
                stroke="#888EA8"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 12.5A2.5 2.5 0 0122 10V9c0-4-1-5-5-5H7C3 4 2 5 2 9v.5a2.5 2.5 0 010 5v.5c0 4 1 5 5 5h10c4 0 5-1 5-5a2.5 2.5 0 01-2.5-2.5zM9 14.75l6-6M14.994 14.75h.01M8.994 9.25h.01"
            ></path>
        </svg>
    );
};

export default IconSideBarExpenses;
