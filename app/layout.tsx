import ProviderComponent from '@/components/layouts/provider-component';
import 'react-perfect-scrollbar/dist/css/styles.css';
import '../styles/tailwind.css';
import '../app/globals.css';
import '../app/checkbox.css';
import '../styles/tailwind.css';
import { Metadata } from 'next';
import { Nunito, Josefin_Sans } from 'next/font/google';
import getpath from '@/books-utilities/utils/actions/get_path';
import { loggeduser } from '@/books-utilities/utils/Logged_user';
import getHost from '@/books-utilities/utils/actions/get_base_host';
import ConsoleRootlayout from '@/console-utilities/components/ConsoleRootlayout';


export const metadata: Metadata = {
    title: {
        template: '%s | BRYXO',
        default: 'BRYXO',
    },
};
const nunito = Nunito({
    weight: ['400', '500', '600', '700', '800'],
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-nunito',
});

type UserType = {
    email: string;
    sub: string;
    user: {
        id: string;
        email: string;
        firstname: string;
        lastname: string;
        phone: string;
        gender: string | null;
        nation: string | null;
        tax_country: string | null;
        lang: string | null;
        time_zone: string | null;
        currency: string | null;
        title: string | null;
        dob: string | null;
        secondry_emails: string[];
        secondry_numbers: string[];
        otp: string | null;
        otp_expiry: string | null;
        location: string | null;
        completed: boolean;
    };
    iat: number;
    exp: number;
    jti: string;
};
const joseph = Josefin_Sans({
    weight: ['700'],
    subsets: ['latin'],
    variable: '--font-joseph',
});

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: { [key: string]: string } }) {
    // console.log('layout  running')
    const CurrentHost = await getHost();
    const currentUrl = await getpath();

    // const CheckUserinCompleteForms = await Check_user_incomplete_forms();
    const SessionUser = await loggeduser();

 

    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/books/icons/books_favicon.ico" sizes="any" />
            </head>
            <body className={`${nunito.variable} ${joseph.variable}`}>
                <ProviderComponent>
                    <ConsoleRootlayout SessionUser={SessionUser} children={children} />
                </ProviderComponent>
            </body>
        </html>
    );
}
