import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const PlusIconSvg: FC<IconMailProps> = ({ className }) => {
    return (
        <>
            <svg height="17" width="17" fill="none" className={className} viewBox="0 0 17 17" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.12207 1.56482V15.5648" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
                <path d="M1.12207 8.56482L15.1221 8.56482" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
            </svg>
        </>
    );
};
export default PlusIconSvg;
