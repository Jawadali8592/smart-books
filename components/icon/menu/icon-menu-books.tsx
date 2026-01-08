import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const IconMenuBooks: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
            <svg height="22" width="17" fill="none" className={className} viewBox="0 0 17 22" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M13.3064 1.35986H2.41064L8.24367 5.91884C9.32787 6.89462 9.62261 8.17751 9.67022 8.58007V15.4886H13.3064C14.9063 15.4886 15.4447 14.3632 15.5139 13.8005V3.33372C15.5139 1.90006 14.0422 1.42046 13.3064 1.35986Z"
                    stroke="currentColor"
                />
                <path
                    d="M7.2274 6.96955L1.51343 1.69727V15.0728L6.91571 20.475C7.95459 21.5139 8.33551 20.5616 8.39611 19.9556V9.22914C8.39611 8.25259 7.61697 7.31585 7.2274 6.96955Z"
                    stroke="currentColor"
                />
            </svg>
        </>
    );
};

export default IconMenuBooks;
