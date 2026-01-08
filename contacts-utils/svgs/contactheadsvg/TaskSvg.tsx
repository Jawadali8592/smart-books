import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const TaskSvg: FC<IconMailProps> = ({ className }) => {
    return (
        <>
            <svg height="17" width="17" fill="none" className={className} viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_2681_14959)">
                    <path d="M9.09668 6.64062H12.5967" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M5.10352 6.64063L5.60352 7.14063L7.10352 5.64062" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9.09668 11.3076H12.5967" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M5.10352 11.3076L5.60352 11.8076L7.10352 10.3076" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path
                        d="M6.85002 15.387H10.85C14.1833 15.387 15.5167 14.0537 15.5167 10.7204V6.72038C15.5167 3.38704 14.1833 2.05371 10.85 2.05371H6.85002C3.51668 2.05371 2.18335 3.38704 2.18335 6.72038V10.7204C2.18335 14.0537 3.51668 15.387 6.85002 15.387Z"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </g>
                <defs>
                    <clipPath id="clip0_2681_14959">
                        <rect height="16" width="16" fill="white" transform="translate(0.850098 0.720703)" />
                    </clipPath>
                </defs>
            </svg>
        </>
    );
};
export default TaskSvg;
