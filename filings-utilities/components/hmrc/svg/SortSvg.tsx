import { FC } from 'react';

interface SortSvgProps {
    className?: string;
}

const SortSvg: FC<SortSvgProps> = ({ className }) => {
    return (
        <svg height="20" width="20" fill="none" className={className} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_2023_32940)">
                <path
                    d="M10.4395 4.87305L9.56055 5.75195L6.25977 2.46094L6.25 20H5L5.00977 2.43164L1.68945 5.75195L0.810547 4.87305L5.625 0.0585938L10.4395 4.87305ZM18.3203 14.248L19.209 15.127L14.3945 19.9414L9.57031 15.127L10.459 14.248L13.7598 17.5488L13.75 0H15L15.0098 17.5586L18.3203 14.248Z"
                    fill="currentColor"
                />
            </g>
            <defs>
                <clipPath id="clip0_2023_32940">
                    <rect height="20" width="20" fill="white" />
                </clipPath>
            </defs>
        </svg>
    );
};

export default SortSvg;
