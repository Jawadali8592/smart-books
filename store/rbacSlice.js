import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    role: null,
    currentOrg: {},
    invoices: {},
    payments: {},
    reports: {},
    customers: {},
    expenses: {},
    userId: null,
    isAuthenticated: false,
    lastLogin: null,
};

const rbacSlice = createSlice({
    name: 'rbac',
    initialState,
    reducers: {
        setRole(state, { payload }) {
            state.role = payload;
        },
        setCurrentOrg(state, { payload }) {
            state.currentOrg = payload;
        },
        setInvoices(state, { payload }) {
            state.invoices = payload;
        },
        setPayments(state, { payload }) {
            state.payments = payload;
        },

        setCustomers(state, { payload }) {
            state.customers = payload;
        },

        setReports(state, { payload }) {
            state.reports = payload;
        },
        setExpenses(state, { payload }) {
            state.expenses = payload;
        },

        setUserId(state, { payload }) {
            state.userId = payload;
        },
        setAuthenticationStatus(state, { payload }) {
            state.isAuthenticated = payload;
        },
        setLastLogin(state, { payload }) {
            state.lastLogin = payload ? new Date(payload).toISOString() : null;
        },
        resetState(state) {
            state.role = null;
            state.currentOrg = {};
            state.invoices = {};
            state.payments = {};
            state.reports = {};
            state.customers = {};
            state.expenses = {};
            state.userId = null;
            state.isAuthenticated = false;
            state.lastLogin = null;
        },
    },
});

export const { setCurrentOrg, setRole, setInvoices, setCustomers, setExpenses, setPayments, setReports, setUserId, setAuthenticationStatus, setLastLogin, resetState } = rbacSlice.actions;

export default rbacSlice.reducer;
