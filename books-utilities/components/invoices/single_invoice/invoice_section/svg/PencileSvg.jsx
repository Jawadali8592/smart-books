import React from 'react';

const PencileSvg = ({ className }) => {
    return (
        <>
            <svg height="15" width="15" fill="none" className={className} viewBox="0 0 15 15" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M7.48687 14.0453H14.5098M9.13921 2.47811L1.70448 9.91284C1.16029 10.457 0.730627 11.1176 0.599822 11.876C0.46775 12.6418 0.4238 13.5921 0.876976 14.0452C1.33015 14.4984 2.28045 14.4545 3.04621 14.3224C3.80461 14.1916 4.46518 13.7619 5.00937 13.2177L12.4441 5.78301M9.13921 2.47811C9.13921 2.47811 11.6179 -0.000555404 13.2703 1.65189C14.9228 3.30434 12.4441 5.78301 12.4441 5.78301M9.13921 2.47811L12.4441 5.78301"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default PencileSvg;
