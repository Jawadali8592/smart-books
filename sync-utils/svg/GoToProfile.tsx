import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const GoToProfile: FC<IconMailProps> = ({ className }) => {
    return (
        <>
            <svg height="13" width="13" fill="none" className={className} viewBox="0 0 13 13" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M7.32031 2.02441H10.8203V5.52441M10.8203 7.89291V10.2744C10.8203 10.4733 10.7413 10.6641 10.6006 10.8047C10.46 10.9454 10.2692 11.0244 10.0703 11.0244H2.57031C2.3714 11.0244 2.18063 10.9454 2.03998 10.8047C1.89933 10.6641 1.82031 10.4733 1.82031 10.2744V2.77441C1.82031 2.5755 1.89933 2.38474 2.03998 2.24408C2.18063 2.10343 2.3714 2.02441 2.57031 2.02441H4.82031M6.77031 6.07441L10.5953 2.24941"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};
export default GoToProfile;
