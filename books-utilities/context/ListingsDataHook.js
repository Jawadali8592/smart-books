import React from 'react';
import { create } from 'zustand';


const listingsData_store = create((set) => ({
    listingsData: [],
    // remove_index: () => set({ rate: null }),
    set_listingsData: (state) => set({ listingsData: state }),
}));

export default function listingsData_global_state() {
    const listingsData = listingsData_store((state) => state.listingsData);

    const setListingsData = listingsData_store((state) => state.set_listingsData);

    return { listingsData, setListingsData };
}
