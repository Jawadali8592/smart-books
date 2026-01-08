import Header from '@/books-utilities/components/role-base-access/slugpage-utils/Header';
import RoleBaseTabs from '@/books-utilities/components/role-base-access/slugpage-utils/RoleBaseTabs';
import { fetch_scopes_and_permissions } from '@/books-utilities/utils/paths/Backend_paths';
import axios from 'axios';
import React from 'react';

async function fetchPermissions(roleName, orgId) {
    try {
        const response = await axios.get(`${process.env.IDENTITY_BASE_HOST}${fetch_scopes_and_permissions}/${orgId}?role=${roleName}&app_name=books`);
        return response?.data;
    } catch (error) {
        console.error('Error fetching roles:', error);
        throw new Error('Failed to fetch scopes and permissions');
    }
}

export default async function page({ params }) {
    var serverSideParams = params;
    const orgId = serverSideParams['org-id'];
    const roleName = serverSideParams['role-name'];
    const permissions = await fetchPermissions(roleName, orgId);

    return (
        <div className="mx-6">
            <Header orgId={orgId} roleName={roleName} />
            <RoleBaseTabs permissions={permissions?.data} />
        </div>
    );
}