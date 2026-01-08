import React from 'react';
import { create } from 'zustand';

const globalSharedDataStore = create((set) => ({
    globalSharedData: null,
    setGlobalSharedData: (state) => set({ globalSharedData: state }),
}));

export default function GlobalSharedDataState() {
    const globalSharedData = globalSharedDataStore((state) => state.globalSharedData);
    const setGlobalSharedData = globalSharedDataStore((state) => state.setGlobalSharedData);

    return { globalSharedData, setGlobalSharedData };
}
