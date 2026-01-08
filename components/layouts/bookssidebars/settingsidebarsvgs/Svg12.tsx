import { FC } from 'react';

interface Svg12Props {
    className?: string;
}

const Svg12: FC<Svg12Props> = ({ className }) => {
    return (
        <>
            <svg height="21" width="20" fill="none" className={className} viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_3952_22977)">
                    <path d="M20 0.0273438H0V20.0273H20V0.0273438Z" fill="white" fillOpacity="0.01" />
                    <path
                        d="M15.4173 9.19429L14.1673 10.4443L9.58398 5.86096L10.834 4.61096C11.459 3.98592 13.7507 2.94427 15.4173 4.61096C17.084 6.27762 16.0423 8.56925 15.4173 9.19429Z"
                        fill="currentColor"
                        fillOpacity="0.1"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path d="M17.4993 2.52734L15.416 4.61068" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path
                        d="M4.58359 10.8604L5.83359 9.61035L10.4169 14.1937L9.16693 15.4437C8.54193 16.0687 6.25026 17.1104 4.58359 15.4437C2.91693 13.777 3.95859 11.4854 4.58359 10.8604Z"
                        fill="currentColor"
                        fillOpacity="0.1"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path d="M9.58398 13.361L11.2507 11.6943" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M2.5 17.5277L4.58333 15.4443" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M6.66602 10.444L8.33268 8.77734" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <defs>
                    <clipPath id="clip0_3952_22977">
                        <rect height="20" width="20" fill="white" transform="translate(0 0.0273438)" />
                    </clipPath>
                </defs>
            </svg>
        </>
    );
};

export default Svg12;
