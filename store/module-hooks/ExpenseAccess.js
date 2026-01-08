import { useSelector } from 'react-redux';

const useExpenseModule = (key) => {
    if (!key) return null;

    const expenses = useSelector((state) => state.rbac.expenses);

    if (expenses?.disable) {
        return !expenses?.disable;
    }

    const invoiceModule = expenses?.scopes?.find((item) => item?.slug === key);

    return invoiceModule?.enabled;
};

export default useExpenseModule;
