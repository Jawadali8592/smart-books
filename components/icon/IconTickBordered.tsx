import { FC } from 'react';

interface IconTickBorderedProps {
    className?: string;
}

const IconTickBordered: FC<IconTickBorderedProps> = ({ className }) => {
    return (
        <>
            <svg xmlns="http://www.w3.org/2000/svg" className={className}  fill="none" viewBox="0 0 33 33">
                <circle cx="16.66" cy="16.954" r="15.5" fill="none" stroke="currentColor"></circle>
                <path fill="none" fillOpacity="0.25" stroke="currentColor" d="M15.55 18.722l.353.353.354-.354 5.303-5.303.706.708-6.363 6.364-3.536-3.536.707-.707 2.476 2.475z"></path>
            </svg>
        </>
    );
};

export default IconTickBordered;
