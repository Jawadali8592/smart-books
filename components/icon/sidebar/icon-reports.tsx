import { FC } from 'react';

interface IconSideBarReportsProps {
    className?: string;
}

const IconSideBarReports: FC<IconSideBarReportsProps> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 22 22" className={className}>
            <path
                stroke="#888EA8"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.666 13.75s.917-.917 3.667-.917 4.583 1.834 7.333 1.834 3.667-.917 3.667-.917v-11s-.917.917-3.667.917-4.583-1.834-7.333-1.834-3.667.917-3.667.917v11zM3.666 20.167V13.75"
            ></path>
        </svg>
    );
};

export default IconSideBarReports;
