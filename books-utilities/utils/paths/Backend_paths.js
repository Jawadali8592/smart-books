// company house api path

// identity ///////////////////////
export const logoutfromAllApps = '/identity/api/auth/global/logout';

export const company_house_api_path = '/books/api/company-house';

// user apis path
export const track_user_api_path = '/v1/users/track_forms';

// companies api path
export const create_company_path = '/v1/org/add_organization';
export const change_default_company = '/v1/org_members/default/update';
export const get_user_comapnies_api_path = '/v1/org/user_organization_first';
export const get_organization_api_path = '/v1/org';
export const get_Single_organization_api_path = '/v1/org/get';
export const edit_Single_organization_api_path = '/v1/org/edit';
export const edit_Single_organization_vatSettings_api_path = '/v1/org/edit/settings/vat';
export const Adfin_integration_api_path = '/v1/org/integerate/adfin';

// customers api path
export const contact_base_api_path = '/v1/contacts';
export const add_contact_api_path = '/v1/contacts/add_contact';
export const get_contacts_api_path = '/v1/contacts/get_contacts';
export const get_contact_api_path = '/v1/contacts/get_contact';
export const update_contact_api_path = '/v1/contacts/update_contact';
export const get_contact_credits_api_path = '/v1/contacts/credits';

// invoices api apth
export const invoice_api_base_path = '/v1/invoices';
export const edit_invoice_api_path = '/v1/invoices/edit';
export const get_invoice_api_path = '/v1/invoices/get';
export const get_invoices_api_path = '/v1/invoices/all';
export const add_invoice_api_path = '/v1/invoices/upload-invoice';
export const schedule_payments_of_invoice_api_path = '/v1/invoices/schedule-payments';
export const distribution_methods_of_invoice_api_path = '/v1/invoices/distribution-methods';
export const credits_applied_of_invoice_api_path = '/v1/invoices/credits_applied';
export const mark_sent_invoice_api_path = '/v1/invoices/status/sent';
export const shedule_invoice_api_path = '/v1/invoices/schedule';
export const activate_reminder_invoice_api_path = '/v1/invoices/activate/reminders';
export const stop_reminder_invoice_api_path = '/v1/invoices/stop/reminders';
export const writeoff_invoice_api_path = '/v1/invoices/writeoff';
export const cancelwriteoff_invoice_api_path = '/v1/invoices/writeoff/cancel';
export const void_invoice_api_path = '/v1/invoices/void';
export const cancel_void_invoice_api_path = '/v1/invoices/cancel/void';
export const bulk_mark_as_sent_invoice_api_path = '/v1/invoices/bulk/mark-as-sent';

// reccurring invoices
export const reccurring_invoice_api_base_path = '/v3/recurringinvoices';
export const create_reccurring_invoice_api_base_path = '/v3/recurringinvoices/create';
export const edit_reccurring_invoice_api_base_path = '/v3/recurringinvoices/edit';
export const pause_reccurring_invoice_api_base_path = '/v3/recurringinvoices/status/stop';
export const resume_reccurring_invoice_api_base_path = '/v3/recurringinvoices/status/resume';

// counts api path
export const num_of_counts_api_path = '/v1/count/num_of_counts';

// products api path
export const products_api_path = '/v1/products';
export const get_products_api_path = '/v1/products/all';
export const add_product_api_path = '/v1/products/upload-products';
export const edit_product_api_path = '/v1/products';

// record payments api path
export const get_pending_invoices_of_customer_api_path = '/v1/paymentrecords/get/unpaid-invoices';
export const get_recordpayments_api_path = '/v1/paymentrecords/all';
export const get_childpayments_api_path = '/v1/paymentrecords/payments/all';
export const delete_childpayments_api_path = '/v1/paymentrecords/payments';
export const get_recordpayments_base_api_path = '/v1/paymentrecords';
export const delete_single_record_payment = '/v1/paymentrecords';
export const add_rc_payments_api_path = '/v1/paymentrecords/add-records';
export const add_collect_payments_api_path = '/v1/paymentrecords/collect-payments';
export const edit_rc_payments_api_path = '/v1/paymentrecords/edit';

// payment terms ///////////////////////////////////////////////////////////////////
export const payment_terms_api_path = '/v1/payment/terms';

// employee ///////////////////////////////////////////////////////////////////////
export const employees_api_path = '/v1/employee'
export const create_employees_api_path = '/v1/employee/create'

// refunds ///////////////////////////////////////////////////////////////////
export const paymentrefunds_base_api_path = '/v1/payments/refunds';
export const delete_paymentrefund_base_api_path = '/v1/payments/refund';

// credit notes api path ///////////////////////////////////
export const credit_notes_base_api_path = '/v1/credit_notes';
export const get_credit_notes_api_path = '/v1/credit_notes/all';
export const add_credit_notes_api_path = '/v1/credit_notes/add_credit_note';


// subdomain verification
export const query_subdomain = '/v1/tenants/check-subdomain';
export const create_tenant = '/v1/tenants/create-tenant';

// endpoints for

export const generate_otp = '/console/verification/v1/send/otp';
export const verify_otp = '/console/verification/v1/verify/otp';
export const check_verification = '/books/v1/verify/isVerified';

// export const generate_otp = '/v1/verify/generate-otp';
// export const verify_otp = '/v1/verify/verify-otp';
// export const check_verification = '/v1/verify/isVerified';

// credits api path
export const apply_credits_api_path = '/v1/credits/apply_credit_note';
export const credits_api_path = '/v1/credits';

// items api path
export const get_items_api_path = '/v1/items/all';
// export const credits_api_path = "/v1/credits";

// user paths
export const get_current_user_data = '/v1/users/get_logged_user';
export const get_current_user_incompleteform_data = '/v1/users/trackform';

// accounts paths
export const chart_of_accounts_api_path = '/v1/chartofaccounts';
export const get_chart_of_accounts_api_path = '/v1/chartofaccounts/all';
export const get_org_chart_of_accounts_api_path = '/v1/chartofaccounts/org/chartofaccounts';
export const get_main_accounts_api_path = '/v1/chartofaccounts/main-accounts';
export const create_chart_of_accounts_api_path = '/v1/chartofaccounts/create';

// expenses paths
export const add_expense_api_path = '/v1/expenses/create';
export const edit_expense_api_path = '/v1/expenses/edit';
export const add_bulk_expense_api_path = '/v1/expenses/bulkcreate';
export const all_expenses_api_path = '/v1/expenses/all';
export const get_expense_api_path = '/v1/expenses/';

// reports
export const report_cash_flow_api_path = '/v1/reports/cashflow';
export const report_trial_balance_api_path = '/v1/reports/trial_balance';
export const report_balance_sheet_api_path = '/v1/reports/balance_sheet';
export const report_profit_loss_api_path = '/v1/reports/profitandloss';
export const report_tax_details_api_path = '/v1/reports/taxdetails';
export const vat_report_details_api_path = '/v1/reports/vatsummary';

export const account_transactions_details_api_path = '/v1/reports/accounts';

// hmr connection
export const connect_with_hmrc_api_path = process.env.NEXUS_BACKEND_URL + '/oauth20/auth';
export const get_org_vat_periods_api_path = process.env.NEXUS_BACKEND_URL + '/oauth20/vat_hmrc_obligations';
export const get_connection_with_hmrc_api_path = process.env.NEXUS_BACKEND_URL + '/oauth20/hmrc/connection/status';
export const test_fraud_prevention_hmrc_api_path = `${process.env.NEXUS_BACKEND_URL}${'/oauth20/hmrcFraudPreventionApi'}`;

// export const connect_with_hmrc_api_path = process.env.BACKEND_URL + '/oauth20/auth';
// export const get_org_vat_periods_api_path = process.env.BACKEND_URL + '/oauth20/vat_hmrc_obligations';
// export const get_connection_with_hmrc_api_path = process.env.BACKEND_URL + '/oauth20/hmrc/connection/status';



// journals
export const create_journal_api_path = '/v3/journals/create';
export const manual_journals_api_path = '/v3/journals/';
export const edit_manual_journals_api_path = '/v3/journals/edit';

// bank accounts
export const bank_accounts_api_path = '/v3/bankaccounts/';
export const create_bank_accounts_api_path = '/v3/bankaccounts/create';

// opening balances

export const opening_balance_api_path = '/v3/settings/openingbalances';
export const create_opening_balance_api_path = '/v3/settings/openingbalances/create';
export const get_opening_balance_api_path = '/v3/settings/openingbalances/details';

// filings vat returns
export const vat_returns_api_path = '/v1/filings/vat-returns';
export const file_vat_returns_api_path = '/v1/filings/vat-returns/file';
export const create_vat_return_api_path = '/v1/filings/vat-returns/create';
export const create_vat_return_online_hmrc_api_path = '/v1/filings/vat-returns/file-online/create';

// notify emails
export const invoice_email_api_path = '/v1/email/invoice/';
export const payment_email_api_path = '/v1/email/payment/';

// files route
export const send_files = '/v1/files/';

// taxes
export const addtax_api_bath = '/v1/tax/add-tax';
export const tax_api_base_bath = '/v1/tax';

// taxes filings
export const tax_filings_settings_api_base_path = '/v1/filings/taxfilings/settings';
export const create_tax_filings_settings_api_path = '/v1/filings/taxfilings/settings/create';
export const create_tax_filings_settings_file_to_hmrc_with_books_api_path = '/v1/filings/taxfilings/settings/file-to-hmrc-with-books/create';

// dashboard
export const get_org_profit_loss_chart_api_path = '/v1/dashboard/profitandloss/chart';
export const get_expenses_chart_api_path = '/v1/dashboard/expensesbycategory';
export const get_unpaidInvoices_chart_api_path = '/v1/invoices/unpaid-invoices/total';
export const get_cashflow_chart_api_path = '/v1/reports/cashflow/chart';

// email templates

export const get_email_template_api_path = '/settings/email/template';
export const create_email_template_api_path = '/settings/email/template/create';
export const get_email_template_placeholders_api_path = '/settings/email/template/placeholders';

//Role base Access

export const fetch_roles = '/rbac/api/roles';
export const global_roles_endpoint = '/rbac/api/roles';
export const fetch_scopes_and_permissions = '/rbac/api/permissions';
export const mark_a_module_as_flag = '/rbac/api/permissions';
export const scopes_and_permissions_books_api_path = '/v1/rbac/permissions';
export const roles_books_api_path = '/v1/rbac/roles';

export const get_alll_org_members = '/v1/org_members/all/get';
export const get_user_orgs_and_roles_api_path = '/v1/org_members/all/orgs/get';

// payment link
export const generate_payment_url = '/v1/payment/generate-payment';
export const update_payment_url = '/v1/payment/update/paymentlink';
export const allUsers = '/api/members';

// Members
export const org_members_create = '/v1/org_members/create/';
export const approval_of_member = '/v1/org_members/approve/update';
export const update_status_memeber = '/v1/org_members/update';
export const delete_status_memeber = '/v1/org_members/delete';
