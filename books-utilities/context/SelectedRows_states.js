import React from 'react';
import { create } from 'zustand';


const selected_rows_store = create((set) => ({
    selected_rows: [],
    // remove_index: () => set({ rate: null }),
    set_selected_rows: (state) => set({ selected_rows: state }),
}));

export default function SelectedRows_states() {
    const selectedRows = selected_rows_store((state) => state.selected_rows);

    const setSelectedRows = selected_rows_store((state) => state.set_selected_rows);

    return { selectedRows, setSelectedRows };
}
