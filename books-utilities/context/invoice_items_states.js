import React, { useState } from 'react';
import { product_items_state } from './store';
import { initial_product_obj } from './initial_state_values';

export default function invoice_items_hook() {
    const setProducts = product_items_state((state) => state.set_products);
    const set_initial_products = product_items_state((state) => state.set_initial_products);
    const products = product_items_state((state) => state.products);

    // const [products, setProducts] = useState([initial_product_obj]);
    return { products, setProducts, set_initial_products };
}
