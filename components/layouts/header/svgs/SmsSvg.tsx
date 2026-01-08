import { FC } from 'react';

interface SmsSvgProps {
    className?: string;
}

const SmsSvg: FC<SmsSvgProps> = ({ className }) => {
    return (
        <>
            <svg height="20" width="20" fill="none" className={className} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M15.8333 0.833496H7.49999C6.58333 0.833496 5.83333 1.5835 5.83333 2.50016V5.00016H7.49999V3.3335H15.8333V16.6668H7.49999V15.0002H5.83333V17.5002C5.83333 18.4168 6.58333 19.1668 7.49999 19.1668H15.8333C16.75 19.1668 17.5 18.4168 17.5 17.5002V2.50016C17.5 1.5835 16.75 0.833496 15.8333 0.833496ZM5.84166 11.2252L3.71666 9.10016L2.65833 10.1585L5.83333 13.3335L11.825 7.34183L10.7667 6.2835L5.84166 11.2252Z"
                    fill="currentColor"
                />
            </svg>
        </>
    );
};

export default SmsSvg;
