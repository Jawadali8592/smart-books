import { FC } from 'react';

interface IconVideoProps {
    className?: string;
}

const IconVideo: FC<IconVideoProps> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none" className={className}>
            <g clipPath="url(#clip0_175_10185)">
                <path d="M20.1341 6.49854L14.3008 10.6652L20.1341 14.8319V6.49854Z" stroke="currentColor" stroke-width="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path
                    d="M12.6341 4.83203H3.46745C2.54697 4.83203 1.80078 5.57822 1.80078 6.4987V14.832C1.80078 15.7525 2.54697 16.4987 3.46745 16.4987H12.6341C13.5546 16.4987 14.3008 15.7525 14.3008 14.832V6.4987C14.3008 5.57822 13.5546 4.83203 12.6341 4.83203Z"
                    stroke="currentColor"
                    stroke-width="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </g>
            <defs>
                <clipPath id="clip0_175_10185">
                    <rect width="20" height="20" fill="white" transform="translate(0.967285 0.665283)" />
                </clipPath>
            </defs>
        </svg>
    );
};

export default IconVideo;
