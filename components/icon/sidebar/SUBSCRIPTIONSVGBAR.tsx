import { FC } from 'react';

interface FreeService {
    className?: string;
}

const SUBSCRIPTIONSVGBAR: FC<FreeService> = ({ className }) => {
    return (
        <svg height="20" width="21" fill="none" className={className} viewBox="0 0 21 20" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M2.31274 9.99781C2.31274 6.85531 2.31274 5.28365 3.28941 4.30781C4.26608 3.33198 5.83691 3.33115 8.97941 3.33115H12.3127C15.4552 3.33115 17.0269 3.33115 18.0027 4.30781C18.9786 5.28448 18.9794 6.85531 18.9794 9.99781C18.9794 13.1403 18.9794 14.712 18.0027 15.6878C17.0261 16.6636 15.4552 16.6645 12.3127 16.6645H8.97941C5.83691 16.6645 4.26524 16.6645 3.28941 15.6878C2.31358 14.7111 2.31274 13.1403 2.31274 9.99781Z"
                stroke="#888EA8"
                strokeWidth="1.5"
            />
            <path d="M8.97941 13.3311H5.64608M12.3127 13.3311H11.0627M2.31274 8.33115H18.9794" stroke="#888EA8" strokeLinecap="round" strokeWidth="1.5" />
        </svg>
    );
};

export default SUBSCRIPTIONSVGBAR;
