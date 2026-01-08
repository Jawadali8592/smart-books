import React from 'react';
import { useSelector } from 'react-redux';
import Dropdown from '@/components/dropdown';
import IconCaretsDown from '@/components/icon/icon-carets-down';
import { useDispatch } from 'react-redux';
import { ToggleAccountsWithNonZeroValues } from '@/store/themeConfigSlice';
const ToggleAccountsWithZeroOrNonZeroValues = () => {
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    const accountsWithNonZeroValues = useSelector((state) => state.themeConfig.accountsWithNonZeroValues);
    const dispatch = useDispatch();
    return (
        <>
            <button type="button" className="btn btn-outline-primary btn-sm " onClick={() => dispatch(ToggleAccountsWithNonZeroValues())}>
                {accountsWithNonZeroValues ? 'Accounts with Non-Zero Values' : 'All Accounts'}
               <IconCaretsDown className='' /> 
            </button>
        </>
    );
};

export default ToggleAccountsWithZeroOrNonZeroValues;
