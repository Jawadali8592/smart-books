import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const WebsiteLinkSvg: FC<IconMailProps> = ({ className }) => {
    return (
        <>
            <svg height="17" width="17" fill="none" className={className} viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.4563 5.57031C11.9364 6.44778 10.2113 6.9075 8.4563 6.90281C6.70127 6.9075 4.97624 6.44778 3.4563 5.57031" stroke="currentColor" />
                <path d="M3.4563 11.9971C4.97411 11.1231 6.69485 10.6631 8.4463 10.6631C10.1978 10.6631 11.9185 11.1231 13.4363 11.9971" stroke="currentColor" />
                <path d="M7.7063 14.7773C6.40808 13.0464 5.7063 10.941 5.7063 8.77734C5.7063 6.61364 6.40808 4.50831 7.7063 2.77734" stroke="currentColor" />
                <path d="M9.2063 2.77734C10.5045 4.50831 11.2063 6.61364 11.2063 8.77734C11.2063 10.941 10.5045 13.0464 9.2063 14.7773" stroke="currentColor" />
                <path
                    d="M8.4563 14.7773C11.77 14.7773 14.4563 12.0911 14.4563 8.77734C14.4563 5.46364 11.77 2.77734 8.4563 2.77734C5.14259 2.77734 2.4563 5.46364 2.4563 8.77734C2.4563 12.0911 5.14259 14.7773 8.4563 14.7773Z"
                    stroke="currentColor"
                />
            </svg>
        </>
    );
};
export default WebsiteLinkSvg;
