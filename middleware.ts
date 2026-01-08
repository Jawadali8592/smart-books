'use server';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { loggeduser } from './books-utilities/utils/Logged_user';
import { match as pathMatch } from 'path-to-regexp';
import { fetch_scopes_and_permissions, get_user_comapnies_api_path, get_user_orgs_and_roles_api_path, scopes_and_permissions_books_api_path } from './books-utilities/utils/paths/Backend_paths';
import { decryptData, encryptData } from './books-utilities/utils/helper_functions/encryptions_decryptions/EncryptOrDecryptFunctions';
import DeleteUserSessionOnUnverified from './books-utilities/utils/actions/sessions/DeleteUserSessionOnUnverified';
import { generateUserToken } from './books-utilities/utils/helper_functions/encryptions_decryptions/encryptAuthToken';
import { get_api_template } from './books-utilities/utils/All_apis/get_apis/get_api_template_file';
import { getTenantofOrg, getUserTenants } from './console-utilities/hooks/get_tenant';

async function getOrgsInMiddleware(userId: string) {
    try {
        // console.log(`getting user role `);
        // console.log(`https://api.bryxobooks.com/v1/org_members/all/orgs/get/${userId}`);

        const result = await get_api_template(`${process.env.BACKEND_URL}${get_user_orgs_and_roles_api_path}/${userId}`, {});

        if (!result) {
            throw new Error(`${'Error in fetching user role & orgs in middlware'}`);
            return;
        }

        const user_companies = result?.payload;

        if (user_companies?.length > 0) {
            return { status: 200, companies: user_companies, booksOrgLength: result?.count };
        } else {
            return { status: 404, companies: [], booksOrgLength: result?.count };
        }

        // return {
        //     status: 200,
        //     companies: [
        //         { id: '0524b512-c22d-4a77-b436-960693fd15b7', role: 'owner' },
        //         { id: 'ad3bf63b-5a82-4ecd-bb56-9eec621ccb3a', role: 'owner' },
        //     ],
        // };
    } catch (err) {
        console.error(err?.message + ' ' + 'error in orgs api in middleware');
        return null;
    }
}

// async function ScopesAndRoles(org_id: string, role: string) {
    async function ScopesAndRoles() {
    try {
        // console.log(`getting user scopes `);
        // console.log(`${process.env.IDENTITY_BASE_HOST}${fetch_scopes_and_permissions}/${org_id}?role=${role}&app_name=books`);
        // https://api.bryxoid.com/rbac/api/permissions/0524b512-c22d-4a77-b436-960693fd15b7?role=owner&app_name=books //

        // const response = await fetch(`${process.env.IDENTITY_BASE_HOST}${fetch_scopes_and_permissions}/${org_id}?role=${role}&app_name=books`, {
        //     method: 'GET',
        //     cache: 'no-cache',
        // });

        // if (!response.ok) {
        //     const errorData = await response.json();

        //     if (errorData?.msg) {
        //         throw new Error(`${errorData.msg}`);
        //         return errorData.msg;
        //     } else {
        //         throw new Error(`${'Error fetching scops: ' + response.statusText} in middlware`);
        //         return;
        //     }
        // }

        // const result = await response.json();

        const response = await get_api_template(`${process.env.BACKEND_URL}${scopes_and_permissions_books_api_path}`, {});
        const result = response;

        // console.log(JSON.stringify(result, null, 2));

        return {
            invoice: result?.data?.find((singleModule) => singleModule?.module?.slug === 'income_module'),
            expense: result?.data?.find((singleModule) => singleModule?.module?.slug === 'expenses_module'),
            reports: result?.data?.find((singleModule) => singleModule?.module?.slug === 'reports_module'),
            payment: result?.data?.find((singleModule) => singleModule?.module?.slug === 'payment_management'),
            customer: result?.data?.find((singleModule) => singleModule?.module?.slug === 'customer_management'),
        };
    } catch (err) {
        console.error(err);
        console.error(err?.message + 'error in scopes api in middleware');
        return null;
    }
}

function isUUID(str) {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidRegex.test(str);
}

export async function middleware(request: NextRequest) {
    const response = NextResponse.next();

    const protocol: string = request.nextUrl.protocol;
    const hostname: string = request.nextUrl.hostname;
    const pathname: string = request.nextUrl.pathname;
    var urlUnauthorised = '/books/pages/error401';

    const url = new URL(request.url);
    const sessionid_from_url = url.searchParams.get('sessionId');

    const sessionIdFromCookie = request.cookies.get('sessionId')?.value;
    const decodedSessionId = sessionIdFromCookie ? decodeURIComponent(sessionIdFromCookie) : null;

    if (pathname.startsWith('/_next') || pathname.startsWith('/assets') || pathname.startsWith('/images') || pathname.startsWith('/icon') || pathname.startsWith('/apps')) {
        return NextResponse.next();
    }

    const companyId = pathname.split('/')[1];

    const currentCompanyIdinCookie = decryptData(request.cookies.get('org_id')?.value, process.env.SECRET_KEY);
    // const currentCompanyIdinCookie = request.cookies.get('org_id')?.value;
    if (companyId && isUUID(companyId) && companyId != currentCompanyIdinCookie) {
        let encryptoOrgId = encryptData(companyId, process.env.SECRET_KEY);
        response.cookies.set('org_id', encryptoOrgId);
        const tenantOfOrg = await getTenantofOrg(companyId);
        if (tenantOfOrg) {
            let tenant = { tenantId: tenantOfOrg?.tenant?.id, userId: tenantOfOrg?.tenant?.user_id };
            const orgTenant = await generateUserToken(tenant);
            response.cookies.set('org_tenant', orgTenant);
        }
        return response;
    }

    const headers = request.headers;
    const proto = headers.get('x-forwarded-proto') || 'http';
    const host = headers.get('host') || 'localhost';
    const baseUrl = `${proto}://${host}`;
    const currentPath = process.env.NEXT_PUBLIC_BASE_PATH + pathname + request.nextUrl.search;

    const filteredUrl = baseUrl.replace(/(^\w+:|^)\/\//, '');
    const booksredirectPage = process.env.PRODUCTION === 'true' ? `https://${filteredUrl}${currentPath}` : `http://${filteredUrl}${currentPath}`;

    const redirectUrl = `${process.env.IDENTITY_PRODUCTION_HOST}/sign-in?redirectpage=${booksredirectPage}`;

    if (sessionid_from_url) {
        url.searchParams.delete('sessionId');
        let decodedSessionKey = encodeURIComponent(sessionid_from_url);
        const response = NextResponse.redirect(url);
        response.cookies.set('sessionId', decodedSessionKey, {
            httpOnly: true,
            secure: true,
            path: '/',
            sameSite: 'none',
            domain: '.bryxo.one',
        });
        // response.cookies.set('sessionId', decodedSessionKey);

        return response;
    }

    if (!sessionid_from_url) {
        var SessionUser = await loggeduser();

        if (!SessionUser) {
            return NextResponse.redirect(redirectUrl);
        }
        let userId = SessionUser?.user?.id;

        if (SessionUser && !SessionUser?.verified) {
            await DeleteUserSessionOnUnverified();
            return NextResponse.redirect(redirectUrl);
        }
        // set auth token in cookies ///////////////////////////////////////
        const authtoken = await generateUserToken({ userId });
        const currentAuthToken = request.cookies.get('auth-token')?.value;
        if (authtoken && authtoken != currentAuthToken) {
            response.cookies.set('auth-token', authtoken);
            const userTenant = await getUserTenants();
            if (userTenant) {
                let tenant = { tenantId: userTenant?.id, userId: userTenant?.user_id };
                const decoded_userTenant = await generateUserToken(tenant);
                response.cookies.set('user_tenant', decoded_userTenant);
            }
            return response;
        }
        // set user in cookies //////////////////////////////////////
        const currentUserId = decryptData(request.cookies.get('user_id')?.value, process.env.SECRET_KEY);
        if (userId && userId != currentUserId) {
            let encryptoUserId = encryptData(userId, process.env.SECRET_KEY);
            response.cookies.set('user_id', encryptoUserId);
            return response;
        }
        // console.log('✅ Session validated');
        // console.log(currentAuthToken)

        if (SessionUser && companyId && isUUID(companyId) && currentCompanyIdinCookie && (currentAuthToken || currentUserId)) {
            // console.log('✅ ----------------------- SessionUser && companyId ----------------------------');

            // const userOrgs = await getOrgsInMiddleware(SessionUser?.user?.id);

            // if (userOrgs?.companies?.length > 0) {
            // console.log('✅ ----------------------- userOrgs?.companies?.length > 0 ----------------------------');

            // var currentOrg = userOrgs?.companies?.find((items) => items?.id === companyId);
            var currentOrg = currentCompanyIdinCookie;

            // console.log(currentOrg)

            if (currentOrg) {
                // console.log('✅ ----------------------- currentOrg ----------------------------');
                var orgWiseScopes = await ScopesAndRoles();
                // var orgWiseScopes = await ScopesAndRoles(companyId, currentOrg.role);

                // {* --- INCOME MODULE MIDDLEWARE CHECKS ---*}
                const invoiceScopes = Array.isArray(orgWiseScopes) ? undefined : orgWiseScopes?.invoice;

                const isReceivablesPath = pathname.match(/^\/[^\/]+\/receivables(?:\/|$)/i);

                const matchInvoicePath = pathMatch('/:bookId/receivables/:receivableId/edit');
                const isEditInvoicePath = matchInvoicePath(pathname);

                const matchInvoiceView = pathMatch('/:bookId/receivables');
                const isViewInvoice = matchInvoiceView(pathname);

                const matchInvoiceNewPath = pathMatch('/:bookId/receivables/new');
                const isNewInvoiceRoute = matchInvoiceNewPath(pathname);

                if (invoiceScopes?.disable === true && isReceivablesPath) {
                    // console.log('Redirecting to home...');
                    return NextResponse.redirect(new URL(urlUnauthorised, request.url));
                }

                if (!invoiceScopes?.scopes?.find((singleScope) => singleScope?.slug === 'create_invoice')?.enabled && !!isNewInvoiceRoute) {
                    // console.log('Redirecting to home...');
                    return NextResponse.redirect(new URL(urlUnauthorised, request.url));
                }

                if (!invoiceScopes?.scopes?.find((singleScope) => singleScope?.slug === 'view_invoice')?.enabled && !!isViewInvoice) {
                    // console.log('Redirecting to home...');
                    return NextResponse.redirect(new URL(urlUnauthorised, request.url));
                }

                if (!invoiceScopes?.scopes?.find((singleScope) => singleScope?.slug === 'edit_invoice')?.enabled && !!isEditInvoicePath) {
                    // console.log('Redirecting to home...');
                    return NextResponse.redirect(new URL(urlUnauthorised, request.url));
                }

                // {* --- CONTACTS MODULE MIDDLEWARE CHECKS ---*}
                const ContactsScope = Array.isArray(orgWiseScopes) ? null : orgWiseScopes?.customer;

                const matchCustomerPath = pathMatch('/:bookId/contacts/:contactId/view');
                const isViewSingleCustomer = matchCustomerPath(pathname);

                if (!ContactsScope?.scopes?.find((singleScope) => singleScope?.slug === 'view_customer')?.enabled && !!isViewSingleCustomer) {
                    // console.log('Redirecting to home...');
                    return NextResponse.redirect(new URL(urlUnauthorised, request.url));
                }

                // {* --- EXPENSES MODULE MIDDLEWARE CHECKS ---*}
                const ExpensesScope = Array.isArray(orgWiseScopes) ? null : orgWiseScopes?.expense;

                const matchExpenseCreate = pathMatch('/:bookId/expenses/new');
                const isCreateExpense = matchExpenseCreate(pathname);

                const matchExpenseView = pathMatch('/:bookId/expenses/:expensesId');
                const isViewExpense = matchExpenseView(pathname);

                const matchExpenseEdit = pathMatch('/:bookId/expenses/:expensesId/edit');
                const isEditExpense = matchExpenseEdit(pathname);

                if (!ExpensesScope?.scopes?.find((singleScope) => singleScope?.slug === 'create_expense')?.enabled && !!isCreateExpense) {
                    // console.log('Redirecting to home...');
                    return NextResponse.redirect(new URL(urlUnauthorised, request.url));
                }

                if (!ExpensesScope?.scopes?.find((singleScope) => singleScope?.slug === 'view_expense')?.enabled && !!isViewExpense) {
                    // console.log('Redirecting to home...');
                    return NextResponse.redirect(new URL(urlUnauthorised, request.url));
                }

                if (!ExpensesScope?.scopes?.find((singleScope) => singleScope?.slug === 'edit_expense')?.enabled && !!isEditExpense) {
                    // console.log('Redirecting to home...');
                    return NextResponse.redirect(new URL(urlUnauthorised, request.url));
                }
                // {* --- EXPENSES MODULE MIDDLEWARE CHECKS ---*}
            }
            // }
        }

        return NextResponse.next();
    }

    return response;
}
