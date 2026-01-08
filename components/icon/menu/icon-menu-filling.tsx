import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const IconMenuFilling: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
            <svg height="21" width="21" fill="none" className={className} viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.01367 7.91602H13.0137M13.0137 14.5828H8.01367M8.01367 11.2492H13.0137" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <path
                    d="M16.3468 4.58282V17.0828C16.3468 17.3038 16.259 17.5157 16.1028 17.672C15.9465 17.8282 15.7346 17.916 15.5136 17.916H5.51362C5.29264 17.916 5.08071 17.8282 4.92446 17.672C4.7682 17.5157 4.68042 17.3038 4.68042 17.0828V3.74922C4.68042 3.52824 4.7682 3.31631 4.92446 3.16005C5.08071 3.0038 5.29264 2.91602 5.51362 2.91602H14.6804M16.3468 4.58282L14.6804 2.91602M16.3468 4.58282H14.6804V2.91602"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default IconMenuFilling;
