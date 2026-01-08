import React from 'react';
const { selected_chart_of_account_state } = require('./store');

export default function selected_chart_of_account_hook() {
    const set_selected_chart_of_account = selected_chart_of_account_state((state) => state.set_selected_chart_of_account);
    const remove_selected_chart_of_account = selected_chart_of_account_state((state) => state.remove_selected_chart_of_account);
    const selected_chart_of_account = selected_chart_of_account_state((state) => state.account);
    return { set_selected_chart_of_account, selected_chart_of_account, remove_selected_chart_of_account };
}
