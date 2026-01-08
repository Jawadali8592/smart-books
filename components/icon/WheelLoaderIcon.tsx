import { FC } from 'react';

interface WheelLoaderIconProps {
    className?: string;
}

const WheelLoaderIcon: FC<WheelLoaderIconProps> = ({ className }) => {
    return (
        <>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                className={'inline-block shrink-0 animate-[spin_2s_linear_infinite] align-middle ltr:mr-2 rtl:ml-2' + ' ' + className}
                viewBox="0 0 24 24"
            >
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path>
            </svg>
        </>
    );
};

export default WheelLoaderIcon;
