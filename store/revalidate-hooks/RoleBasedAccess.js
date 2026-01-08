import { useDispatch } from 'react-redux';
import { setReports, setInvoices, setCustomers, setExpenses, setPayments } from '@/store/rbacSlice';

const useSetData = () => {
    const dispatch = useDispatch();

    return (payload) => {
        try {
            if (!payload) {
                console.error('Payload is undefined or null');
                return false;
            }

            if (payload.length === 0) {
                console.error('Empty payload received');
                return false;
            }

            var invoiceModule = payload?.find((items) => items?.module?.slug === 'income_module');
            var paymentModule = payload?.find((items) => items?.module?.slug === 'payment_management');
            var customerModule = payload?.find((items) => items?.module?.slug === 'customer_management');
            var reportsModule = payload?.find((items) => items?.module?.slug === 'reports_module');
            var expensesModule = payload?.find((items) => items?.module?.slug === 'expenses_module');

            if (invoiceModule) dispatch(setInvoices(invoiceModule));
            if (paymentModule) dispatch(setPayments(paymentModule));
            if (customerModule) dispatch(setCustomers(customerModule));
            if (reportsModule) dispatch(setReports(reportsModule));
            if (expensesModule) dispatch(setExpenses(expensesModule));

            return true;
        } catch (error) {
            console.error('Error processing data:', error);
            return false;
        }
    };
};

export default useSetData;
