import { FC } from 'react';

interface GradientSvgTwoChartsProps {
    className?: string;
}

const GradientSvgTwoCharts: FC<GradientSvgTwoChartsProps> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="526" height="95" fill="none" viewBox="0 0 526 95" className={className}>
            <path
                fill="url(#paint0_linear_4010_9570)"
                d="M0 94.484v-6.148c20.456 0 37.989-33.126 58.444-33.126 20.456 0 37.99 11.042 58.445 11.042s37.989-44.168 58.444-44.168c20.456 0 37.989 38.647 58.445 38.647C254.233 60.73 271.767 0 292.222 0c20.456 0 37.989 60.73 58.445 60.73 20.455 0 37.989-38.646 58.444-38.646 20.456 0 37.989 44.168 58.445 44.168 20.455 0 37.988-11.042 58.444-11.042v39.274H0z"
            ></path>
            <defs>
                <linearGradient id="paint0_linear_4010_9570" x1="0" x2="0" y1="0" y2="165.63" gradientUnits="userSpaceOnUse">
                    <stop offset="0.45" stopColor="#fff" stopOpacity="0.16"></stop>
                    <stop offset="1" stopColor="#fff" stopOpacity="0.01"></stop>
                </linearGradient>
            </defs>
        </svg>
    );
};

export default GradientSvgTwoCharts;
