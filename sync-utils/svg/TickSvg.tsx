import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const TickSvg: FC<IconMailProps> = ({ className }) => {
    return (
        <>
            <svg height="17" width="17" fill="none" className={className} viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M8.565 13.7975C5.557 13.7975 3.125 11.3655 3.125 8.35748C3.125 5.34948 5.557 2.91748 8.565 2.91748C11.573 2.91748 14.005 5.34948 14.005 8.35748C14.005 11.3655 11.573 13.7975 8.565 13.7975ZM8.565 3.55748C5.909 3.55748 3.765 5.70148 3.765 8.35748C3.765 11.0135 5.909 13.1575 8.565 13.1575C11.221 13.1575 13.365 11.0135 13.365 8.35748C13.365 5.70148 11.221 3.55748 8.565 3.55748Z"
                    fill="currentColor"
                />
                <path d="M7.92462 10.7254L5.14062 7.94138L5.58862 7.49338L7.92462 9.82938L11.5406 6.21338L11.9886 6.66138L7.92462 10.7254Z" fill="currentColor" />
            </svg>
        </>
    );
};
export default TickSvg;
