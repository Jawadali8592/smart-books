import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const IconMenuSync: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <svg height="21" width="21" fill="none" className={className} viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_1761_9712)">
                <path
                    d="M17.1803 15.0605C18.4253 14.573 19.6803 13.4622 19.6803 11.2214C19.6803 7.88802 16.9028 7.05469 15.5136 7.05469C15.5136 5.38802 15.5136 2.05469 10.5136 2.05469C5.51359 2.05469 5.51359 5.38802 5.51359 7.05469C4.12442 7.05469 1.34692 7.88802 1.34692 11.2214C1.34692 13.4622 2.60192 14.573 3.84692 15.0605M6.83026 16.6272L8.30359 18.1005C8.61312 18.4101 8.98059 18.6556 9.38502 18.8231C9.78945 18.9907 10.2229 19.0769 10.6607 19.0769C11.0984 19.0769 11.5319 18.9907 11.9363 18.8231C12.3408 18.6556 12.7082 18.4101 13.0178 18.1005L13.3128 17.8064"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M14.0952 14.4731L12.6219 12.9998C12.3124 12.6903 11.9449 12.4447 11.5405 12.2772C11.136 12.1097 10.7026 12.0234 10.2648 12.0234C9.82705 12.0234 9.39358 12.1097 8.98915 12.2772C8.58472 12.4447 8.21725 12.6903 7.90772 12.9998L7.61356 13.294M7.12522 18.6898L6.83105 16.6273L8.89272 16.9223L7.12522 18.6898Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path d="M13.801 12.4106L14.0952 14.4731L12.0327 14.1781L13.801 12.4106Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <defs>
                <clipPath id="clip0_1761_9712">
                    <rect height="20" width="20" fill="white" transform="translate(0.513672 0.388184)" />
                </clipPath>
            </defs>
        </svg>
    );
};

export default IconMenuSync;
