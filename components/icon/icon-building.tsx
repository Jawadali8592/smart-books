import { FC } from 'react';

interface IconBuildingProps {
    className?: string;
}

const IconBuilding: FC<IconBuildingProps> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="49" fill="none" viewBox="0 0 48 49" className={className}>
            <path
                stroke="#888EA8"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.25"
                d="m32 20.5 4.3 1.29c2.746.824 4.12 1.236 4.91 2.3.79 1.06.79 2.496.79 5.362V44.5m-26-26h6m-6 8h6m2 18v-6c0-1.886 0-2.828-.586-3.414S21.886 34.5 20 34.5h-2c-1.886 0-2.828 0-3.414.586S14 36.614 14 38.5v6m-10 0h40"
            ></path>
            <path
                stroke="#888EA8"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.25"
                d="M6 44.5V13.934c0-5.02 0-7.532 1.582-8.778s3.912-.568 8.574.784l10 2.902c2.812.816 4.218 1.224 5.03 2.338.814 1.112.814 2.626.814 5.658V44.5"
            ></path>
        </svg>
    );
};

export default IconBuilding;
