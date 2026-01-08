import { FC } from 'react';

interface UnReadSvgProps {
    className?: string;
}

const UnReadSvg: FC<UnReadSvgProps> = ({ className }) => {
    return (
        <>
            <svg height="19" width="18" fill="none" className={className} viewBox="0 0 18 19" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M17.3334 5.81667V13.3333C17.3334 14.25 16.5834 15 15.6667 15H4.00008L0.666748 18.3333V3.33333C0.666748 2.41667 1.41675 1.66667 2.33341 1.66667H10.7501C10.7001 1.93333 10.6667 2.21667 10.6667 2.5C10.6667 2.78333 10.7001 3.06667 10.7501 3.33333H2.33341V13.3333H15.6667V6.58333C16.2834 6.45833 16.8501 6.18333 17.3334 5.81667ZM12.3334 2.5C12.3334 3.88333 13.4501 5 14.8334 5C16.2167 5 17.3334 3.88333 17.3334 2.5C17.3334 1.11667 16.2167 0 14.8334 0C13.4501 0 12.3334 1.11667 12.3334 2.5Z"
                    fill="currentColor"
                />
            </svg>
        </>
    );
};

export default UnReadSvg;
