import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const PersoneSvg: FC<IconMailProps> = ({ className }) => {
    return (
        <>
            <svg height="21" width="21" fill="none" className={className} viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M10.3866 8.48155C12.2275 8.48155 13.7199 6.98916 13.7199 5.14821C13.7199 3.30726 12.2275 1.81488 10.3866 1.81488C8.54561 1.81488 7.05322 3.30726 7.05322 5.14821C7.05322 6.98916 8.54561 8.48155 10.3866 8.48155Z"
                    stroke="currentColor"
                />
                <path
                    d="M17.0535 14.7315C17.0535 16.8026 17.0535 18.4815 10.3869 18.4815C3.72021 18.4815 3.72021 16.8026 3.72021 14.7315C3.72021 12.6604 6.70498 10.9815 10.3869 10.9815C14.0688 10.9815 17.0535 12.6604 17.0535 14.7315Z"
                    stroke="currentColor"
                />
            </svg>
        </>
    );
};
export default PersoneSvg;
