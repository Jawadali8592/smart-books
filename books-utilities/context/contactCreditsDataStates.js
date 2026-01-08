import React,{useState} from "react";
import { create } from 'zustand';

const creditsData = create((set) => ({
    data: null,
    // remove_index: () => set({ rate: null }),
    set_creditsData: (state) => set({ data: state }),
}));

export default function contactCreditsDataHook() {

    const creditsData_state = creditsData((state) => state.data);

    const set_creditsData_state = creditsData((state) => state.set_creditsData);

    return { creditsData_state, set_creditsData_state };
}
