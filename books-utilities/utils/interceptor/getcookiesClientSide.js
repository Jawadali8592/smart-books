 function getcookiesClientSidefn() {
    let user_id = 'user_id';
    let org_id = 'org_id';
    let userAuthToken = 'auth-token';
    let orgTenant = 'org_tenant';
    let userTenant = 'user_tenant';

    try {
        if (!document) {
            return null;
        }

        const value = `; ${document?.cookie}`;
        const cookies = {};

        // Extract org_id
        const authParts = value.split(`; ${userAuthToken}=`);
        if (authParts.length === 2) {
            cookies.userAuthToken = authParts.pop().split(';').shift();
        }

        const userTenantParts = value.split(`; ${userTenant}=`);
        if (userTenantParts.length === 2) {
            cookies.userTenant = userTenantParts.pop().split(';').shift();
        }
        
        const orgTenantParts = value.split(`; ${orgTenant}=`);
        if (orgTenantParts.length === 2) {
            cookies.orgTenant = orgTenantParts.pop().split(';').shift();
        }
        // Extract org_id
        const orgParts = value.split(`; ${org_id}=`);
        if (orgParts.length === 2) {
            cookies.org_id = orgParts.pop().split(';').shift();
        }

        // Extract user_id
        const userParts = value.split(`; ${user_id}=`);
        if (userParts.length === 2) {
            cookies.user_id = userParts.pop().split(';').shift();
        }

        // If both cookies are found, return the object
        if (cookies.user_id || cookies.org_id || cookies.userAuthToken || cookies.orgTenant || cookies.userTenant) {
            return cookies;
        }

        return null;
    } catch (error) {
        return null;
    }
}

export { getcookiesClientSidefn };
