import { FC } from 'react';

interface IconMenuDashboardProps {
    className?: string;
}

const TEAMSVGSIDEBAR: FC<IconMenuDashboardProps> = ({ className }) => {
    return (
        <>
          
            <svg height="21" width="20" fill="none" className={className} viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M13.3332 18.1123V16.4456C13.3332 15.5616 12.982 14.7137 12.3569 14.0886C11.7317 13.4635 10.8839 13.1123 9.99984 13.1123H4.99984C4.11578 13.1123 3.26794 13.4635 2.64281 14.0886C2.01769 14.7137 1.6665 15.5616 1.6665 16.4456V18.1123"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M7.49984 9.77897C9.34079 9.77897 10.8332 8.28659 10.8332 6.44564C10.8332 4.60469 9.34079 3.1123 7.49984 3.1123C5.65889 3.1123 4.1665 4.60469 4.1665 6.44564C4.1665 8.28659 5.65889 9.77897 7.49984 9.77897Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M18.333 18.1124V16.4457C18.3325 15.7071 18.0866 14.9897 17.6341 14.406C17.1817 13.8223 16.5481 13.4053 15.833 13.2207M13.333 3.2207C14.05 3.40429 14.6855 3.82129 15.1394 4.40596C15.5932 4.99064 15.8395 5.70973 15.8395 6.44987C15.8395 7.19001 15.5932 7.9091 15.1394 8.49378C14.6855 9.07845 14.05 9.49545 13.333 9.67904"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};

export default TEAMSVGSIDEBAR;
