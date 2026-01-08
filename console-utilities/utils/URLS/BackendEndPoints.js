// ORGANIZATION
export const add_organization = '/console/org/v1/organization';
export const get_tenant_orgs = '/console/org/v1/user/organizations';

// TENANTS
export const get_user_tenant = '/console/tenants/v1/tenants';
export const get_tenant_of_org_api_path = '/console/org/v1/tenant-data';
export const create_console_tenant = '/console/tenants/v1/tenant';
export const verify_subdomain = '/console/tenants/v1/verify/subdomain';
export const checkOrgExistinConsoleApiPath = '/console/org/v1/user/organizations/registration';

// MAILBOX
export const create_mailbox = '/console/email/v1/email/subdomain';
export const get_tenant_emails = '/console/email/v1/tenant/email';
export const update_mailbox_prefix = '/console/email/v1/email/update';
export const update_mailbox_password = '/console/email/v1/email/password';

// EMAIL
export const get_emails = '/console/mailbox/v1/all/mails';
export const send_email = '/console/mailbox/v1/send/email';
export const get_emaiL_categories = '/console/categories/v1/email';
export const mark_as_read = '/console/mailbox/v1/mark-read';
export const inbox_count = '/console/mailbox/v1/counts';

// PAYMENT AUTH
export const adfin_client_credentials = '/api/auth/token';
export const adfin_biller_accesss = '/api/auth/access';
export const adfin_force_refresh = '/api/auth/refresh';
export const adfin_user_active = '/api/auth/integrations';
