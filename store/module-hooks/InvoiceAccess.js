import { useSelector } from 'react-redux';

const useInvoiceModule = (key) => {
    if (!key) return null;

    const invoices = useSelector((state) => state.rbac.invoices);

    if (invoices?.disable) {
        return !invoices?.disable;
    }

    const invoiceModule = invoices?.scopes?.find((item) => item?.slug === key);

    return invoiceModule?.enabled;
};

export default useInvoiceModule;
