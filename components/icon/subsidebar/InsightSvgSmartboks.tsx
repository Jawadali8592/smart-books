import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const InsightSvgSmartboks: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
            <svg height="21" width="16" fill="none" className={className} viewBox="0 0 16 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M13.0096 0.810059H2.11383L7.94686 5.36904C9.03105 6.34481 9.32579 7.6277 9.37341 8.03027V14.9388H13.0096C14.6095 14.9388 15.1479 13.8134 15.2171 13.2507V2.78391C15.2171 1.35026 13.7454 0.870653 13.0096 0.810059Z"
                    stroke="currentColor"
                />
                <path
                    d="M6.93058 6.41974L1.21661 1.14746V14.523L6.61889 19.9252C7.65777 20.9641 8.0387 20.0118 8.0993 19.4058V8.67933C8.0993 7.70279 7.32016 6.76604 6.93058 6.41974Z"
                    stroke="currentColor"
                />
            </svg>
        </>
    );
};

export default InsightSvgSmartboks;
