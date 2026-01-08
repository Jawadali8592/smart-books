import { create } from 'zustand';
import { initial_product_obj_sample } from './initial_state_values';


export const current_company_state = create((set) => ({
    company: {},

    // remove_company: () => set({ company: {} }),
    set_company: (state) => set({ company: state }),
}));

export const main_url_state = create((set) => ({
    url: '',

    remove_main_url_state: () => set({ url: '' }),
    set_main_url: (state) => set({ url: state }),
}));

export const selected_customer_state = create((set) => ({
    customer: null,

    remove_selected_customer: () => set({ customer: null }),
    set_selected_customer: (state) => set({ customer: state }),
}));

export const selected_supplier_state = create((set) => ({
    supplier: null,

    remove_selected_supplier: () => set({ supplier: null }),
    set_selected_supplier: (state) => set({ supplier: state }),
}));

export const selected_chart_of_account_state = create((set) => ({
    account: null,

    remove_selected_chart_of_account: () => set({ account: null }),
    set_selected_chart_of_account: (state) => set({ account: state }),
}));

// product items global state
var initial_product_obj = { ...initial_product_obj_sample };

export const product_items_state = create((set) => ({
    products: [initial_product_obj],

    // removeProducts: () => set({ customer: null }),
    set_initial_products: () => set({ products: [initial_product_obj] }),
    set_products: (state) => set({ products: state }),
}));

// selected invoice items index
export const selected_item_index_state = create((set) => ({
    index: null,

    remove_index: () => set({ index: null }),
    set_index: (state) => set({ index: state }),
}));

// current exchange rate
export const exchange_rate = create((set) => ({
    rate: 1,

    // remove_index: () => set({ rate: null }),
    set_exchange_rate: (state) => set({ rate: state }),
}));

// current mileage rate
export const mileage_rate = create((set) => ({
    rate: 1,

    // remove_index: () => set({ rate: null }),
    set_mileage_rate: (state) => set({ rate: state }),
}));

// current mileage rate
export const print_report = create((set) => ({
    print: true,
    // remove_index: () => set({ rate: null }),
    set_print_report: (state) => set({ print: state }),
}));

// page loading
// export const page_loading_state = create((set) => ({
//     page_loading: false,
//     // remove_index: () => set({ rate: null }),
//     start_routing: (state) => set({ page_loading: state }),
// }));

// global state for top up modal open / close
export const top_up_modal_state = create((set) => ({
    key: null,

    remove_top_up_modal_state: () => set({ key: '' }),
    set_top_up_modal_state: (state) => set({ key: state }),
}));

// settings_sidebar_state
export const settings_sidebar_state = create((set) => ({
    toggle_settings_sidebar: false,
    // remove_index: () => set({ rate: null }),
    set_toggle_settings_sidebar: (state) => set({ toggle_settings_sidebar: state }),
}));

// org chart of accounts
export const org_chart_of_accounts_state = create((set) => ({
    org_chartofaccounts: [],
    // remove_index: () => set({ rate: null }),
    set_org_chartofaccounts: (state) => set({ org_chartofaccounts: state }),
}));


// selected rows