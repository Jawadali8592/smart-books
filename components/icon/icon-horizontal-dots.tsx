import { FC } from 'react';

interface IconHorizontalDotsProps {
    className?: string;
}

const IconHorizontalDots: FC<IconHorizontalDotsProps> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={className} width="21" height="21" viewBox="0 0 21 21" fill="none">
            <path
                d="M11.7799 10.9809C11.7799 10.5206 11.4069 10.1475 10.9466 10.1475C10.4864 10.1475 10.1133 10.5206 10.1133 10.9809C10.1133 11.4411 10.4864 11.8142 10.9466 11.8142C11.4069 11.8142 11.7799 11.4411 11.7799 10.9809Z"
                stroke="currentColor"
                stroke-width="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M11.7799 5.14762C11.7799 4.68739 11.4069 4.31429 10.9466 4.31429C10.4864 4.31429 10.1133 4.68739 10.1133 5.14762C10.1133 5.60786 10.4864 5.98096 10.9466 5.98096C11.4069 5.98096 11.7799 5.60786 11.7799 5.14762Z"
                stroke="currentColor"
                stroke-width="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M11.7799 16.8144C11.7799 16.3541 11.4069 15.981 10.9466 15.981C10.4864 15.981 10.1133 16.3541 10.1133 16.8144C10.1133 17.2746 10.4864 17.6477 10.9466 17.6477C11.4069 17.6477 11.7799 17.2746 11.7799 16.8144Z"
                stroke="currentColor"
                stroke-width="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
};

export default IconHorizontalDots;
