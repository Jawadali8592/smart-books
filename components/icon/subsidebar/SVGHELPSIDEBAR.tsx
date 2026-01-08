import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const SVGHELPSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
           
            <svg height="21" width="20" fill="none" viewBox="0 0 20 21 " className={className} xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M9.99984 19.2116C14.6022 19.2116 18.3332 15.4806 18.3332 10.8783C18.3332 6.27588 14.6022 2.54492 9.99984 2.54492C5.39746 2.54492 1.6665 6.27588 1.6665 10.8783C1.6665 15.4806 5.39746 19.2116 9.99984 19.2116Z"
                    stroke="currentColor"
                />
                <path
                    d="M9.99984 14.2116C11.8408 14.2116 13.3332 12.7192 13.3332 10.8783C13.3332 9.03731 11.8408 7.54492 9.99984 7.54492C8.15889 7.54492 6.6665 9.03731 6.6665 10.8783C6.6665 12.7192 8.15889 14.2116 9.99984 14.2116Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                />
                <path d="M12.4998 8.37826L15.8332 5.04492M4.1665 16.7116L7.49984 13.3783M7.49984 8.37826L4.1665 5.04492M15.8332 16.7116L12.4998 13.3783" opacity="0.5" stroke="#888EA8" />
            </svg>
        </>
    );
};

export default SVGHELPSIDEBAR;
