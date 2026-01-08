import React from 'react';
const { selected_supplier_state } = require('./store');

export default function selected_supplier_hook() {
    const set_selected_supplier = selected_supplier_state((state) => state.set_selected_supplier);
    const remove_selected_supplier = selected_supplier_state((state) => state.remove_selected_supplier);
    const selected_supplier = selected_supplier_state((state) => state.supplier);
    return { set_selected_supplier, selected_supplier, remove_selected_supplier };
}
