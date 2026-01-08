import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const TAXESSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" className={className} viewBox="0 0 21 21" fill="none">
                <path d="M18.4056 5.61914L13.4056 10.6191M12.5724 14.7859H6.73877M10.0724 11.4523H6.73877" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M13.7808 6.03589H13.864M17.9472 10.2023H18.0308" stroke="currentColor" stroke-width="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path
                    d="M15.9055 13.9523V17.2859C15.9055 17.5069 15.8177 17.7188 15.6615 17.8751C15.5052 18.0314 15.2933 18.1191 15.0723 18.1191H4.23872C4.01774 18.1191 3.80581 18.0314 3.64956 17.8751C3.4933 17.7188 3.40552 17.5069 3.40552 17.2859V3.95234C3.40552 3.73136 3.4933 3.51943 3.64956 3.36318C3.80581 3.20692 4.01774 3.11914 4.23872 3.11914H10.0723"
                    stroke="#888EA8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default TAXESSVGSIDEBAR;
