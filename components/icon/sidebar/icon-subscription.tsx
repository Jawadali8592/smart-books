import { FC } from 'react';

interface MySubscription {
    className?: string;
}

const MySubscription: FC<MySubscription> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" fill="none" viewBox="0 0 21 21" className={className}>
            <path
                stroke="#888EA8"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M17.656 13.406a1.577 1.577 0 00-2.006-1.245c-1.129.3-1.64 1.817-1.129 2.764.531.983.785 1.935.093 3.284-.135.261-.202.393-.165.474.037.082.156.082.394.082h2.813M13.49 15.59h3.645"
            ></path>
            <path
                stroke="#888EA8"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M11.406 18.765h-2.31c-2.717 0-4.077 0-5.02-.665a3.416 3.416 0 01-.713-.67c-.707-.889-.707-2.167-.707-4.726v-2.12c0-2.47 0-3.705.391-4.69.628-1.586 1.957-2.836 3.642-3.428 1.046-.368 2.357-.368 4.982-.368 1.499 0 2.249 0 2.847.21.962.339 1.722 1.053 2.08 1.959.225.563.225 1.269.225 2.68v2.235"
            ></path>
            <path
                stroke="#888EA8"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M2.656 10.432a2.778 2.778 0 012.778-2.778c.555 0 1.209.097 1.748-.047a1.392 1.392 0 00.983-.984c.144-.539.047-1.193.047-1.748a2.778 2.778 0 012.778-2.777"
            ></path>
        </svg>
    );
};

export default MySubscription;
