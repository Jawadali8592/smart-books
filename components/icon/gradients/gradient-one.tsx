import { FC } from 'react';

interface GradientSvgChartsProps {
    className?: string;
}

const GradientSvgCharts: FC<GradientSvgChartsProps> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="526" height="103" fill="none" viewBox="0 0 526 103" className={className}>
            <path
                fill="url(#paint0_linear_4010_9583)"
                d="M0 102.285V80.259c20.456 0 37.99-29.767 58.445-29.767 20.456 0 37.989 9.922 58.444 9.922 20.456 0 37.989-39.688 58.445-39.688 20.455 0 37.989 34.727 58.444 34.727 20.456 0 37.989-54.57 58.445-54.57 20.455 0 37.989 54.57 58.444 54.57 20.456 0 37.989-34.727 58.445-34.727 20.455 0 37.989 39.688 58.444 39.688 20.456 0 37.989-9.922 58.445-9.922 0 0-.001-47.427-.001 51.793H0z"
            ></path>
            <defs>
                <linearGradient id="paint0_linear_4010_9583" x1="0" x2="0" y1="0.882" y2="149.713" gradientUnits="userSpaceOnUse">
                    <stop offset="0.45" stopColor="#fff" stopOpacity="0.16"></stop>
                    <stop offset="1" stopColor="#fff" stopOpacity="0.01"></stop>
                </linearGradient>
            </defs>
        </svg>
    );
};

export default GradientSvgCharts;
