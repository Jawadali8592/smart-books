import React,{useState} from "react";
import { create } from 'zustand';

const downloadpdf = create((set) => ({
    download: true,
    // remove_index: () => set({ rate: null }),
    set_download_pdf: (state) => set({ download: state }),
}));

export default function download_pdf_hook() {
    // const [index, setIndex] = useState(null);
    const download_pdf_state = downloadpdf((state) => state.download);

    const set_download_pdf_state = downloadpdf((state) => state.set_download_pdf);

    return { download_pdf_state, set_download_pdf_state };
}
