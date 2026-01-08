import { FC } from 'react';

interface IconSidebarDocsProps {
    className?: string;
}

const IconSidebarDocs: FC<IconSidebarDocsProps> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 22 22" className={className}>
            <path stroke="#888EA8" strokeLinecap="round" d="M16.5 9.167h-4.584"></path>
            <path stroke="#888EA8" d="M9.166 2.75h5.958c.426 0 .639 0 .818.024a2.75 2.75 0 012.367 2.367c.024.179.024.392.024.817"></path>
            <path
                stroke="#888EA8"
                d="M1.834 6.37c0-.808 0-1.213.064-1.55A3.667 3.667 0 014.82 1.897c.337-.064.741-.064 1.55-.064.355 0 .532 0 .702.016.735.069 1.431.357 1.999.828.132.11.257.235.508.485l.504.505c.748.747 1.122 1.121 1.57 1.37.245.137.506.245.777.322.493.14 1.022.14 2.079.14h.343c2.413 0 3.619 0 4.403.706.072.065.141.134.206.206.705.784.705 1.99.705 4.404v2.018c0 3.457 0 5.186-1.074 6.26-1.073 1.074-2.802 1.074-6.259 1.074H9.167c-3.457 0-5.185 0-6.26-1.074-1.073-1.074-1.073-2.803-1.073-6.26V6.371z"
            ></path>
        </svg>
    );
};

export default IconSidebarDocs;
