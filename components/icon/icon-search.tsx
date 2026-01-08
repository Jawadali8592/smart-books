import { FC } from 'react';

interface IconSearchProps {
    className?: string;
}

const IconSearch: FC<IconSearchProps> = ({ className }) => {
    return (
        <svg height="20" width="20" fill="none" className={className} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M9.15788 15.8333C12.8398 15.8333 15.8245 12.8486 15.8245 9.16667C15.8245 5.48477 12.8398 2.5 9.15788 2.5C5.47598 2.5 2.49121 5.48477 2.49121 9.16667C2.49121 12.8486 5.47598 15.8333 9.15788 15.8333Z"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
            />
            <path d="M17.4912 17.5L13.8662 13.875" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </svg>
    );
};

export default IconSearch;
