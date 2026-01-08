'use client';
import App from '@/App';
import store from '@/store';
import { Provider } from 'react-redux';
import Providers from '@/books-utilities/utils/Providers';
import { ReactNode, Suspense } from 'react';


// import { ni18nConfig } from 'ni18n.config.ts';

interface IProps {
    children?: ReactNode;
}

const ProviderComponent = ({ children }: IProps) => {
    return (
        <Provider store={store}>
          
                <App>
                    {/* these providers are our custom providers of old smart books project */}
                    <Providers>{children}</Providers>
                </App>
           
        </Provider>
    );
};

export default ProviderComponent;
