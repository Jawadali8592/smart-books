import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const REPORTSSIDEBARSVg: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
            <svg xmlns="http://www.w3.org/2000/svg" className={className} width="20" height="21" viewBox="0 0 20 21" fill="none">
                <path
                    d="M9.45375 2.30615H3.125V15.9437H14.375V7.0799M9.45375 2.30615L14.375 7.0799M9.45375 2.30615V7.0799H14.375M5.625 18.4999H16.875V9.7499M5 9.7499H12.5M5 6.6249H7.5M5 12.8749H12.5"
                    stroke="currentColor"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default REPORTSSIDEBARSVg;
