import { useSelector } from 'react-redux';

const useContactModule = (key) => {
    if (!key) return null;

    const customers = useSelector((state) => state.rbac.customers);

    if (customers?.disable) {
        return !customers?.disable;
    }

    const invoiceModule = customers?.scopes?.find((item) => item?.slug === key);

    return invoiceModule?.enabled;
};

export default useContactModule;
