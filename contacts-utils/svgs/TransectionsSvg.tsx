import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const TransectionsSvg: FC<IconMailProps> = ({ className }) => {
    return (
        <>
            <svg height="20" width="20" fill="none" className={className} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M1.66211 9.99967C1.66211 6.85697 1.66211 5.28563 2.63842 4.30932C3.61473 3.33301 5.18608 3.33301 8.32877 3.33301H11.6621C14.8048 3.33301 16.3762 3.33301 17.3524 4.30932C18.3288 5.28563 18.3288 6.85697 18.3288 9.99967C18.3288 13.1423 18.3288 14.7138 17.3524 15.69C16.3762 16.6663 14.8048 16.6663 11.6621 16.6663H8.32877C5.18608 16.6663 3.61473 16.6663 2.63842 15.69C1.66211 14.7138 1.66211 13.1423 1.66211 9.99967Z"
                    stroke="currentColor"
                />
                <path d="M8.32894 13.333H4.99561" stroke="currentColor" strokeLinecap="round" />
                <path d="M11.6621 13.333H10.4121" stroke="currentColor" strokeLinecap="round" />
                <path d="M1.66211 8.33301H18.3288" stroke="currentColor" strokeLinecap="round" />
            </svg>
        </>
    );
};
export default TransectionsSvg;
