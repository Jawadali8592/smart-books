import { FC } from 'react';

interface IconFoldedPaperProps {
    className?: string;
}

const IconFoldedPaper: FC<IconFoldedPaperProps> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="49" fill="none" viewBox="0 0 48 49" className={className}>
            <path stroke="#888EA8" strokeLinecap="round" strokeWidth="1.249" d="M6 9.5v29.986"></path>
            <path stroke="#888EA8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.249" d="M42 18.5v21M12 3.5h15"></path>
            <path stroke="#888EA8" strokeLinecap="round" strokeWidth="1.249" d="M12 45.5h24"></path>
            <path
                stroke="#888EA8"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.249"
                d="M42 39.5c.016 2.997-3 6-6 6M6 39.5c0 3 3 6 6 6M6 9.496C6 6.5 9 3.566 12 3.5M41.984 18.514 27 3.5M27 12.5c.01 2.984 3.012 6 6 6M27 12.5v-9M33 18.5h9"
            ></path>
            <path stroke="#888EA8" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" d="M12 39.5h9M12 33.5h15M12 27.5h9"></path>
        </svg>
    );
};

export default IconFoldedPaper;
