import { FC } from 'react';

interface SmartHubSvgProps {
    className?: string;
}

const SmartHubSvg: FC<SmartHubSvgProps> = ({ className }) => {
    return (
        <svg height="20" width="20" fill="none" className={className} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_3581_6325)">
                <path
                    d="M3.33341 4.99996C4.25387 4.99996 5.00008 4.25375 5.00008 3.33329C5.00008 2.41282 4.25387 1.66663 3.33341 1.66663C2.41294 1.66663 1.66675 2.41282 1.66675 3.33329C1.66675 4.25375 2.41294 4.99996 3.33341 4.99996Z"
                    fill="currentColor"
                    fillOpacity="0.24"
                    fillRule="evenodd"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M4.16675 17.5C5.54746 17.5 6.66675 16.3807 6.66675 15C6.66675 13.6193 5.54746 12.5 4.16675 12.5C2.78604 12.5 1.66675 13.6193 1.66675 15C1.66675 16.3807 2.78604 17.5 4.16675 17.5Z"
                    fill="currentColor"
                    fillOpacity="0.24"
                    fillRule="evenodd"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M15.8333 18.3334C17.214 18.3334 18.3333 17.2141 18.3333 15.8334C18.3333 14.4527 17.214 13.3334 15.8333 13.3334C14.4525 13.3334 13.3333 14.4527 13.3333 15.8334C13.3333 17.2141 14.4525 18.3334 15.8333 18.3334Z"
                    fill="currentColor"
                    fillOpacity="0.24"
                    fillRule="evenodd"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M9.16659 11.6667C11.0075 11.6667 12.4999 10.1743 12.4999 8.33333C12.4999 6.49237 11.0075 5 9.16659 5C7.32563 5 5.83325 6.49237 5.83325 8.33333C5.83325 10.1743 7.32563 11.6667 9.16659 11.6667Z"
                    fill="currentColor"
                    fillOpacity="0.24"
                    fillRule="evenodd"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M14.1667 4.99996C15.0871 4.99996 15.8333 4.25375 15.8333 3.33329C15.8333 2.41282 15.0871 1.66663 14.1667 1.66663C13.2462 1.66663 12.5 2.41282 12.5 3.33329C12.5 4.25375 13.2462 4.99996 14.1667 4.99996Z"
                    fill="currentColor"
                    fillOpacity="0.24"
                    fillRule="evenodd"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path d="M4.58325 4.58337L6.24992 6.25004" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12.5001 5L11.6667 5.83333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M14.1667 13.9584L11.6667 10.8334" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M5.83325 12.9167L7.49992 11.25" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <defs>
                <clipPath id="clip0_3581_6325">
                    <rect height="20" width="20" fill="white" />
                </clipPath>
            </defs>
        </svg>
    );
};

export default SmartHubSvg;
