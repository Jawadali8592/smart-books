import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const TENANTSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
            <svg height="20" width="21" fill="none" className={className} viewBox="0 0 21 20" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M10.3638 8.60667V14.2104C10.3638 14.4646 10.4647 14.7083 10.6444 14.8881C10.8242 15.0678 11.0679 15.1687 11.3221 15.1687H15.1179C15.9569 15.1687 16.7616 14.8354 17.3549 14.2422C17.9482 13.6489 18.2815 12.8442 18.2815 12.0052C18.2815 11.1662 17.9482 10.3615 17.3549 9.76825C16.7616 9.17497 15.9569 8.84166 15.1179 8.84166C15.0371 8.84166 14.9579 8.84792 14.8788 8.85417C14.6179 6.59 12.6975 4.83167 10.3638 4.83167C8.01125 4.83167 6.07625 6.61791 5.84084 8.90833C5.55794 8.84942 5.2683 8.82952 4.98 8.84917C3.34709 8.95917 2.02875 10.3737 2.03125 12.0104C2.03236 12.8486 2.36615 13.652 2.9593 14.2442C3.55244 14.8364 4.35642 15.169 5.19459 15.1687H7.55209M11.9579 10H9.51667"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default TENANTSVGSIDEBAR;
