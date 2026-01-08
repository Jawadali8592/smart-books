'use client';
import current_company_hook from '@/books-utilities/context/current_company_states';
import main_url_hook from '@/books-utilities/context/main_url_states';
import { useParams, usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import selected_customer_hook from '../context/customer_states';
import invoice_items_hook from '../context/invoice_items_states';
import selected_chart_of_account_hook from '../context/chart_of_accounts_states';
import selected_supplier_hook from '../context/supplier_states';
import get_org_chartofaccounts_fn from './actions/get_org_chartofaccounts';
import get_org_chart_of_accounts_hook from '../context/Get_org_chart_of_accounts_states';
import Loading_component from '../components/Loading_component';


const Providers2 = ({ children, orgData, start_path }) => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    

    const { main_url, set_main_url } = main_url_hook();
    const { set_current_company, current_company } = current_company_hook();
    const { remove_selected_customer } = selected_customer_hook();
    const { remove_selected_chart_of_account } = selected_chart_of_account_hook();
    const { set_org_chartofaccounts } = get_org_chart_of_accounts_hook();

    const { remove_selected_supplier } = selected_supplier_hook();
    const { set_initial_products } = invoice_items_hook();
    const [message, setMessage] = useState(null);
    const [state1, setState1] = useState(null);

    const params = useParams();
    const org_id = params['org-id'];

    useEffect(() => {
        let url = `${start_path}/${params['org-id']}`;
        set_main_url(url);
        set_org_states();
    }, [orgData]);

    useEffect(() => {
        remove_selected_customer();
        remove_selected_supplier();
        remove_selected_chart_of_account();
        set_initial_products();
    }, [pathname]);

    async function set_org_states() {
        
        set_current_company(orgData);
        const org__chartaccounts = await get_org_chartofaccounts_fn(org_id);
        set_org_chartofaccounts(org__chartaccounts);
    }

  

    // console.log('console layout', current_company);

    return <Suspense fallback={<Loading_component />}>{children}</Suspense>;
};

export default Providers2;
