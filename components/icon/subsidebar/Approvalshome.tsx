import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const Approvalshome: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
            <svg xmlns="http://www.w3.org/2000/svg" className={className} width="20" height="21" viewBox="0 0 20 21" fill="none">
                <path
                    fill-rule="evenodd"
                    clipRule="evenodd"
                    d="M9.99996 2.75684C5.74277 2.75684 2.29163 6.20798 2.29163 10.4652C2.29163 14.7223 5.74277 18.1735 9.99996 18.1735C14.2571 18.1735 17.7083 14.7223 17.7083 10.4652C17.7083 6.20798 14.2571 2.75684 9.99996 2.75684ZM1.04163 10.4652C1.04163 5.51762 5.05241 1.50684 9.99996 1.50684C14.9475 1.50684 18.9583 5.51762 18.9583 10.4652C18.9583 15.4128 14.9475 19.4235 9.99996 19.4235C5.05241 19.4235 1.04163 15.4128 1.04163 10.4652Z"
                    fill="currentColor"
                />
                <path
                    fill-rule="evenodd"
                    clipRule="evenodd"
                    d="M13.7752 7.93989C14.0193 8.18397 14.0193 8.5797 13.7752 8.82375L9.92004 12.679C9.35054 13.2485 8.42712 13.2485 7.85765 12.679L6.22468 11.046C5.98061 10.8019 5.98061 10.4062 6.22468 10.1621C6.46876 9.918 6.86449 9.918 7.10857 10.1621L8.74154 11.7951C8.82287 11.8764 8.95479 11.8764 9.03612 11.7951L12.8914 7.93989C13.1355 7.69582 13.5311 7.69582 13.7752 7.93989Z"
                    fill="currentColor"
                />
            </svg>
        </>
    );
};

export default Approvalshome;
