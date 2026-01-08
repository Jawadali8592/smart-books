import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const IconMenuVision: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
            <svg height="21" width="21" fill="none" className={className} viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M10.5137 12.5011C10.9558 12.5011 11.3797 12.3255 11.6923 12.0129C12.0049 11.7003 12.1805 11.2763 12.1805 10.8343C12.1805 10.3922 12.0049 9.96826 11.6923 9.65567C11.3797 9.34309 10.9558 9.16748 10.5137 9.16748C10.0717 9.16748 9.6477 9.34309 9.33512 9.65567C9.02253 9.96826 8.84692 10.3922 8.84692 10.8343C8.84692 11.2763 9.02253 11.7003 9.33512 12.0129C9.6477 12.3255 10.0717 12.5011 10.5137 12.5011Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M18.0137 10.8345C18.0137 10.8345 15.5137 15.8345 10.5137 15.8345C5.51367 15.8345 3.01367 10.8345 3.01367 10.8345C3.01367 10.8345 5.51367 5.83447 10.5137 5.83447C15.5137 5.83447 18.0137 10.8345 18.0137 10.8345Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default IconMenuVision;
