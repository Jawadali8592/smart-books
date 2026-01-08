import React from 'react';
const { org_chart_of_accounts_state } = require('./store');

export default function get_org_chart_of_accounts_hook() {
    const org_chartofaccounts = org_chart_of_accounts_state((state) => state.org_chartofaccounts);

    const set_org_chartofaccounts = org_chart_of_accounts_state((state) => state.set_org_chartofaccounts);

    return { org_chartofaccounts, set_org_chartofaccounts };
}
