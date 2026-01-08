import React from 'react';
const { selected_customer_state } = require('./store');

export default function selected_customer_hook() {
    const set_selected_customer = selected_customer_state((state) => state.set_selected_customer);

    const selected_customer = selected_customer_state((state) => state.customer);
    const remove_selected_customer = selected_customer_state((state) => state.remove_selected_customer);
    return { set_selected_customer, selected_customer, remove_selected_customer };
}
