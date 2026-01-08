'use client';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { Suspense, useCallback, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Loading_component from '../components/Loading_component';
import useSetData from '@/store/revalidate-hooks/RoleBasedAccess';
import current_company_hook from '../context/current_company_states';
import { fetch_scopes_and_permissions, scopes_and_permissions_books_api_path } from './paths/Backend_paths';
import { setRole } from '@/store/rbacSlice';
import { useSelector } from 'react-redux';
import { setCurrentOrg, resetState } from '@/store/rbacSlice';
import { get_api_template } from './All_apis/get_apis/get_api_template_file';

const RoleBasedAccessProvider = ({ children, orgDataWithRole }) => {
    const pathname = usePathname();
    const setData = useSetData();
    const dispatch = useDispatch();
    var urlOrganizationUUID = pathname.split('/')[1];
    const current_company = useSelector((state) => state.rbac.currentOrg);

    useEffect(() => {
        dispatch(setCurrentOrg(orgDataWithRole));
    }, [orgDataWithRole, urlOrganizationUUID]);

    useEffect(() => {
        if (!current_company?.id || !current_company?.role) {
            return;
        }

        console.log('calling');

        dispatch(resetState());

        const fetchRolesAndPermissions = async (orgId, roleName) => {
            try {
                // const response = await axios.get(`${process.env.IDENTITY_BASE_HOST}${fetch_scopes_and_permissions}/${orgId}?role=${roleName}&app_name=books`);
  
                // const result = response?.data;
                const response = await get_api_template(`${process.env.BACKEND_URL}${scopes_and_permissions_books_api_path}`, {});
                const result = response;
                if (result?.success && result?.data) {
                    setData(result?.data);
                    dispatch(setRole(current_company?.role));
                }
            } catch (error) {
                console.error('Error fetching roles:', error);
                throw new Error('Failed to fetch scopes and permissions');
            }
        };

        const orgIdToUse = current_company?.id;

        fetchRolesAndPermissions(orgIdToUse, current_company?.role);
    }, [dispatch, current_company, urlOrganizationUUID]);

    return (
        <div>
            <Suspense fallback={<Loading_component />}>{children}</Suspense>
        </div>
    );
};

export default RoleBasedAccessProvider;
