'use client';
import Dropdown from '@/components/dropdown';
import { useState, useEffect, useRef } from 'react';
import { delete_svg, doublearrow, infotooltip, picimage, plusadd, SideBarPlus, sixdots, tablesvg, threedots } from '../../global/SVGS/AllSvgs';
import Discount_type from './small_dropdowns/Discount_type';
import Tax_dropdown1 from '../../tax/dropdowns/Tax_dropdown1';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import Product_dropdown from './small_dropdowns/product_dropdowns/Product_dropdown';
import invoice_items_selected_index_hook from '@/books-utilities/context/invoice_items_selected_index';
import exchange_rate_hook from '@/books-utilities/context/exchange_rate';
import useDisableNumberInputScroll from '@/books-utilities/utils/hooks/disable_number_scroll';
import Global_textarea_input from '../../../../components/global/Global_textarea_input';
import current_company_hook from '@/books-utilities/context/current_company_states';
import selected_customer_hook from '@/books-utilities/context/customer_states';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import { useForm } from 'react-hook-form';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import { useSelector } from 'react-redux';
import GlobalFileUploadComponent from '@/components/GlobalFileUploadComponent';
import GlobalFileEditComponent from '@/components/GlobalFileEditComponent';
import useInvoiceModule from '@/store/module-hooks/InvoiceAccess';
import GlobalFileUploaderlg from '@/components/global/GlobalFileUploaderlg';
import IconCaretDown from '@/components/icon/icon-caret-down';

const Product_table = ({
    invoice_to_edit,
    form_obj,
    products,
    initial_product_obj,
    setProducts,
    total_tax,
    setTotal_tax,
    total_discount,
    setTotal_discount,
    shipping_cost,
    setShipping_cost,
    adjustment,
    setAdjustment,
    netAmount,
    setNetAmount,
    deposit,
    setDeposit,
    second_last_balance_due,
    setSecond_last_balance_due,
    balance,
    customer_balance,
    setBalance,
    rc_payments,
    setRc_payments,
    r_pay_obj,
    setFiles,
    files,
    customer_currency,
    fetchedFiles,
    setFetchedFiles,
    invoice_form,
    can_vat_shipping_cost,
    setCan_vat_shipping_cost,
    vat_shipping_charge,
    setVat_shipping_charge,
    addVatOnShippingCharge,
}) => {
    let table_heading_style = ' text-[13px] font-bold border-r dark:border-r-black font-inter dark:text-white text-black dark:bg-black bg-light_bg_grey p-2 py-3 ';

    let table_data_style = 'text-[13px] font-inter outline-none font-medium dark:bg-transparent bg-transparent  dark:text-white text-black text-left text-left    ';
    const [modal, setModal] = useState(false);
    const [subtotalIndices, setSubtotalIndices] = useState([]);
    const { current_exchange_rate } = exchange_rate_hook();
    const { selected_customer } = selected_customer_hook();
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    const columns = ['Product', 'Description', 'Quantity', 'Rate', 'Discount', 'Tax', 'Amount'];
    const [open, setOpen] = useState(false);
    const [selectedCols, setSelectedCols] = useState([]);
    const isAttachFile = useInvoiceModule('attach_files_to_invoice');
    const isDiscount = useInvoiceModule('apply_discount_to_invoice');
    const isVat = useInvoiceModule('add_vat_to_invoice');

    // 1) Ref for the container
    const containerRef = useRef(null);

    // 2) When user clicks anywhere in the document, check if it’s outside
    //    our containerRef -> if yes, close the dropdown.
    useEffect(() => {
        function handleClickOutside(e) {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);

        // Cleanup
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Toggle selection in selectedCols
    const handleCheckboxChange = (col) => {
        setSelectedCols((prev) => (prev.includes(col) ? prev.filter((c) => c !== col) : [...prev, col]));
    };

    useEffect(() => {
        calculateNetAmount();
        calculateNet_tax_discount();
    }, [products, vat_shipping_charge]);

    const { current_company } = current_company_hook();
    // console.log(current_company)

    // let currency_code = form_obj.watch("customer_currency");
    let currency_symbol = getCurrencySymbol(current_company?.base_currency);

    const { register, handleSubmit, watch, setValue, reset, errors } = form_obj;

    // const handleInputChange2 = (event) => {
    //     const { name, value } = event.target;
    //     // console.log(value)

    //     if (isNaN(value)) {
    //         return;
    //     }
    //     if (name === 'shippingcost' && !(value < 0)) {
    //         setShipping_cost(parseFloat(value) || 0);
    //     }
    //     if (name === 'adjustment') {
    //         setAdjustment(parseFloat(value) || 0);
    //     }
    // };

    function isNumeric(input) {
        // const regex = /^\d+(\.\d+)?$/;
        // return regex.test(input) && !input.toString().toLowerCase().includes('e');

        return !input.toString().toLowerCase().includes('e');
    }

    function validateNumber(value) {
        const regex = /^[0-9]+(\.[0-9]+)?$/;
        const match = value.match(regex);

        if (match) {
            const number = parseFloat(match[0]);

            // Remove leading zeros if the number is an integer.
            if (Number.isInteger(number) && number > 0) {
                return parseFloat(number.toString().replace(/^0+/, ''));
            } else {
                return number;
            }
        } else {
            return 0;
        }
    }

    useDisableNumberInputScroll();

    const handleInputChange = (index, event, manual) => {
        let { name, value } = event?.target ?? manual;

        const updatedProducts = [...products];

        const isInteger = (val) => /^\d+$/.test(val);

        if (name === 'quantity' || name === 'price' || name === 'discount' || name === 'sales_tax_value') {
            if ((value && value.toString().toLowerCase().includes('e')) || value < 0) {
                console.log('Invalid input for price, discount, sales_tax_value');
                return;
            }
            if (name === 'quantity' && value && !isInteger(value)) {
                console.log('Invalid input for quantity');
                return;
            }
        }
        let type_percentage = updatedProducts[index]['discount_type'] == '%';
        if ((name === 'discount' || name === 'tax') && type_percentage && value > 100) {
            console.log('Invalid input for discount or tax');
            return;
        }
        let num = value;

        if (!isNaN(value)) {
            num = Number(value);
        }

        updatedProducts[index][name] = num;

        // Calculate the amount based on quantity, price, discount, and tax
        if (name === 'quantity' || name === 'price' || name === 'discount' || name === 'sales_tax_value') {
            const quantity = parseFloat(updatedProducts[index].quantity) || 0;
            const price = parseFloat(updatedProducts[index].price) || 0;
            const discount = parseFloat(updatedProducts[index].discount) || 0;
            const sales_tax_value = parseFloat(updatedProducts[index].sales_tax_value) || 0;
            const discountType = updatedProducts[index].discount_type;
            // const taxType = updatedProducts[index].tax_type;

            let discountAmount = 0;
            if (discountType === '%') {
                discountAmount = (price * quantity * discount) / 100;
            } else {
                discountAmount = discount;
            }

            let taxAmount = 0;
            // if (taxType === "%") {
            taxAmount = (price * quantity * sales_tax_value) / 100;
            // } else {
            //   taxAmount = tax;
            // }

            // const discountAmount = (price * discount) / 100;
            // console.log(discountAmount);
            // const taxedAmount = (price * tax) / 100;
            // console.log(taxedAmount);
            const amount = quantity * price - discountAmount + taxAmount;

            updatedProducts[index].amount = Number(amount.toFixed(2));
        }

        setProducts(updatedProducts);
    };

    async function add_discount_type(index, value, field) {
        const updatedProducts = [...products];
        updatedProducts[index][field] = value;
        setProducts(updatedProducts);
        let obj = {};
        if (field == 'discount_type') {
            obj.name = 'discount';
            obj.value = updatedProducts[index]['discount'] || '0';
        }
        // if (field == "tax_type") {
        //   obj.name = "tax";
        //   obj.value = updatedProducts[index]["tax"] || "0";
        // }
        handleInputChange(index, undefined, obj);
    }

    async function add_tax(index, b, obj) {
        // console.log(obj)
        const updatedProducts = [...products];
        // updatedProducts[index]["sales_tax_symbol"] = obj.symbol;
        updatedProducts[index]['sales_tax'] = obj?.sales_tax || '';
        updatedProducts[index]['sales_tax_value'] = obj?.value || 0;
        setProducts(updatedProducts);

        handleInputChange(index, undefined, { name: obj.name, value: obj?.value });
    }

    function add_rc_amounts(index, val, key) {
        let value = val || 0;
        const payments = [...rc_payments];
        payments[index][key] = value;
        setRc_payments(payments);
    }

    const addProductRow = () => {
        setProducts([...products, initial_product_obj]);
    };

    const add_split_payment = () => {
        setRc_payments([...rc_payments, r_pay_obj]);
    };

    const removeProductRow = (index) => {
        const updatedProducts = [...products];
        updatedProducts.splice(index, 1);
        setProducts(updatedProducts);
    };
    const cloneProductRow = (index) => {
        const updatedProducts = [...products];
        const clonedElement = updatedProducts[index];
        const newArray = [...updatedProducts, clonedElement];
        setProducts(newArray);
    };

    const remove_rc_pay = (index) => {
        const payments = [...rc_payments];
        payments.splice(index, 1);
        setRc_payments(payments);
    };

    const calculateNetAmount = () => {
        const total = products.reduce((sum, product) => sum + parseFloat(product.amount || 0), 0);
        setNetAmount(total.toFixed(2));
    };

    const calculateNet_tax_discount = () => {
        let calculatedTax = 0;
        let calculatedDiscount = 0;

        products.forEach((item) => {
            const itemPrice = item.quantity * item.price;

            // Calculate tax
            const tax = (itemPrice / 100) * item.sales_tax_value;
            calculatedTax += tax;

            // Calculate discount
            let discount = 0;
            if (item.discount_type === '%') {
                discount = (itemPrice / 100) * item.discount;
            } else {
                discount = item.discount; // Assume it's a flat discount
            }
            calculatedDiscount += discount;
        });
        if (vat_shipping_charge) {
            calculatedTax += vat_shipping_charge?.grossAmountOfVatOnShippingCharge;
        }

        setTotal_tax(calculatedTax);
        setTotal_discount(calculatedDiscount);
    };

    const addSubtotalRow = () => {
        const lastSubtotalIndex = subtotalIndices[subtotalIndices.length - 1] || -1;
        const nextIndex = products.length;

        const subtotal = products.slice(lastSubtotalIndex + 1, nextIndex).reduce((sum, product) => sum + parseFloat(product.amount || 0), 0);

        setSubtotalIndices([...subtotalIndices, { index: nextIndex, subtotal: subtotal.toFixed(2) }]);
        addProductRow();
    };

    const removeSubtotalRow = (index) => {
        setSubtotalIndices(subtotalIndices.filter((_, i) => i !== index));
    };
    // console.log(products);
    useEffect(() => {
        let vatOnShippingCharge = vat_shipping_charge?.grossAmountOfVatOnShippingCharge || 0;
        let summed = Number(netAmount) + Number(adjustment) + Number(shipping_cost) + Number(vatOnShippingCharge) - Number(deposit);
        setSecond_last_balance_due(summed);
    }, [netAmount, adjustment, shipping_cost, deposit, vat_shipping_charge]);

    // useEffect(() => {
    //   setBalance(second_last_balance_due);
    // }, [second_last_balance_due]);

    // console.log(products)
    const [products_dropdown, setProducts_dropdown] = useState(null);
    const { index, setIndex } = invoice_items_selected_index_hook();

    function show_products_dropdown(index) {
        setProducts_dropdown(index);
        setIndex(index);
    }

    const clearAllListsItems = () => {
        setProducts([initial_product_obj]);
    };

    const netAmountAfterDiscount = (obj) => {
        let { quantity, price, discount_type, discount } = obj;

        let discountAmount = 0;
        if (discount_type === '%') {
            discountAmount = (price * quantity * discount) / 100;
        } else {
            discountAmount = discount;
        }

        const amount = quantity * price - discountAmount;

        return amount || 0.0;
    };

    // console.log(products);

    return (
        <>
            <div className="relative">
                <div className="relative inline-block" ref={containerRef}>
                    {/* Button that toggles the dropdown */}
                    {/* <button type="button" className="absolute -left-8 top-3" onClick={() => setOpen(!open)}>
                        {tablesvg}
                    </button>

               
                    {open && (
                        <div className="absolute left-0 top-12 z-50 w-48 rounded-md bg-white p-3 shadow-lg dark:bg-black">
                            {columns.map((col) => {
                                const isSelected = selectedCols.includes(col);
                                return (
                                    <label
                                        key={col}
                                        className={`
                  mb-2 flex items-center space-x-2 rounded-[6px]
                   p-1.5 last:mb-0
                  hover:bg-primary
                  hover:text-white
                  ${isSelected ? 'bg-primary text-white' : ''}
                `}
                                    >
                                        <input type="checkbox" className="form-checkbox h-[14px] w-[14px]" value={col} checked={isSelected} onChange={() => handleCheckboxChange(col)} />
                                        <span className="text-[12px]">{col}</span>
                                    </label>
                                );
                            })}
                        </div>
                    )} */}
                </div>

                <div className="absolute -left-7 top-[70px] cursor-pointer">{sixdots}</div>

                <div className="absolute -right-10 top-8 cursor-pointer"></div>

                <div className="">
                    <table className=" ">
                        <tbody className="h-full w-full">
                            <div className=" hidden w-[100%] grid-cols-12 items-center xl:grid ">
                                <div className="col-span-3  grid grid-cols-5 items-center">
                                    <div className={table_heading_style + ' col-span-1  border-slate-300 text-center dark:border-black'}>#</div>
                                    <div className={table_heading_style + ' col-span-4   border-slate-300 text-left dark:border-black'}>Product / Service</div>
                                </div>

                                <div className={table_heading_style + ' col-span-2  border-slate-300 text-center dark:border-black'}>Description</div>

                                <div className="col-span-2  grid grid-cols-5 items-center">
                                    <div className={table_heading_style + ' col-span-2 border-slate-300 text-center dark:border-black'}>QTY</div>
                                    <div className={table_heading_style + ' col-span-3 border-slate-300 text-center dark:border-black'}>Rate</div>
                                </div>
                                <div className="col-span-2 grid grid-cols-12 items-center">
                                    <div className={table_heading_style + ' col-span-7 border-slate-300 text-center dark:border-black'}>Discount</div>
                                    <div className={table_heading_style + '  col-span-5 border-slate-300 text-center dark:border-black'}>Net amount</div>
                                </div>

                                <div className="col-span-3 grid grid-cols-2 items-center">
                                    <div className={table_heading_style + '  border-slate-300 text-center dark:border-black'}>VAT</div>
                                    <div className={table_heading_style + ''}>Amount</div>
                                </div>

                                {/* <th className={"table_heading_style"}></th> */}
                            </div>
                            {products?.map((product, index) => {
                                const subtotalIndex = subtotalIndices.findIndex((st) => st.index === index);

                                return (
                                    <>
                                        {subtotalIndex !== -1 && (
                                            <tr>
                                                <td colSpan="6" className="border  p-1 text-right">
                                                    Subtotal
                                                </td>
                                                <td className="border border-slate-200 p-1 dark:border-black">{subtotalIndices[subtotalIndex].subtotal}</td>
                                                <td className="border border-slate-200 px-4 py-2 dark:border-black">
                                                    <button type="button" onClick={() => removeSubtotalRow(subtotalIndex)}>
                                                        {delete_svg}
                                                    </button>
                                                </td>
                                            </tr>
                                        )}
                                        <tr className="relative grid w-[100%] grid-cols-1 items-center border xl:grid-cols-12 ">
                                            <div className=" col-span-1 grid  grid-cols-5 items-center xl:col-span-3">
                                                <div className="sr-only col-span-1  p-2 py-5 text-center  dark:border-black xl:not-sr-only">0{index + 1}</div>
                                                {/* product */}
                                                <div className="col-span-5 h-full border p-2 py-3 dark:border-black xl:col-span-4">
                                                    <div
                                                        className="relative"
                                                        onClick={() => {
                                                            show_products_dropdown(index);
                                                        }}
                                                    >
                                                        <div className="flex  w-[90%] items-center gap-2 rounded-[6px] border p-2 dark:border-dark">
                                                            <div className="mx-2">
                                                                {' '}
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19" fill="none">
                                                                    <path
                                                                        d="M16.0059 3.33398H3.63086C3.40708 3.33398 3.19247 3.42288 3.03424 3.58111C2.876 3.73935 2.78711 3.95396 2.78711 4.17773V14.3027C2.78711 14.5265 2.876 14.7411 3.03424 14.8994C3.19247 15.0576 3.40708 15.1465 3.63086 15.1465H16.0059C16.2296 15.1465 16.4442 15.0576 16.6025 14.8994C16.7607 14.7411 16.8496 14.5265 16.8496 14.3027V4.17773C16.8496 3.95396 16.7607 3.73935 16.6025 3.58111C16.4442 3.42288 16.2296 3.33398 16.0059 3.33398ZM3.63086 3.89648H16.0059C16.0805 3.89648 16.152 3.92612 16.2047 3.97886C16.2575 4.03161 16.2871 4.10314 16.2871 4.17773V12.0809L13.9745 9.76828C13.8961 9.68962 13.803 9.62721 13.7004 9.58462C13.5979 9.54204 13.4879 9.52012 13.3769 9.52012C13.2658 9.52012 13.1559 9.54204 13.0533 9.58462C12.9508 9.62721 12.8576 9.68962 12.7792 9.76828L11.174 11.3735L7.88195 8.08078C7.80357 8.00212 7.71042 7.93971 7.60786 7.89712C7.5053 7.85454 7.39535 7.83262 7.2843 7.83262C7.17325 7.83262 7.06329 7.85454 6.96073 7.89712C6.85817 7.93971 6.76503 8.00212 6.68664 8.08078L3.34961 11.4199V4.17773C3.34961 4.10314 3.37924 4.03161 3.43199 3.97886C3.48473 3.92612 3.55627 3.89648 3.63086 3.89648ZM3.34961 14.3027V12.2173L7.08812 8.47875C7.11425 8.4526 7.14526 8.43186 7.17941 8.4177C7.21355 8.40355 7.25015 8.39626 7.28711 8.39626C7.32407 8.39626 7.36067 8.40355 7.39481 8.4177C7.42895 8.43186 7.45997 8.4526 7.48609 8.47875L13.5913 14.584H3.63086C3.55627 14.584 3.48473 14.5544 3.43199 14.5016C3.37924 14.4489 3.34961 14.3773 3.34961 14.3027ZM16.0059 14.584H14.3887L11.5762 11.7715L13.1814 10.1662C13.2075 10.1401 13.2385 10.1194 13.2727 10.1052C13.3068 10.091 13.3434 10.0838 13.3804 10.0838C13.4174 10.0838 13.4539 10.091 13.4881 10.1052C13.5222 10.1194 13.5533 10.1401 13.5794 10.1662L16.2871 12.8761V14.3027C16.2871 14.3773 16.2575 14.4489 16.2047 14.5016C16.152 14.5544 16.0805 14.584 16.0059 14.584ZM11.2246 7.27148C11.2246 7.16023 11.2576 7.05148 11.3194 6.95898C11.3812 6.86647 11.4691 6.79438 11.5718 6.7518C11.6746 6.70923 11.7877 6.69809 11.8968 6.71979C12.006 6.7415 12.1062 6.79507 12.1849 6.87374C12.2635 6.9524 12.3171 7.05263 12.3388 7.16175C12.3605 7.27086 12.3494 7.38396 12.3068 7.48674C12.2642 7.58953 12.1921 7.67738 12.0996 7.73919C12.0071 7.80099 11.8984 7.83398 11.7871 7.83398C11.6379 7.83398 11.4949 7.77472 11.3894 7.66923C11.2839 7.56374 11.2246 7.42067 11.2246 7.27148Z"
                                                                        fill="currentColor"
                                                                    />
                                                                </svg>
                                                            </div>
                                                            <input
                                                                className={table_data_style + ''}
                                                                style={{ width: '100%' }}
                                                                name="title"
                                                                value={product.title}
                                                                onChange={(event) => handleInputChange(index, event)}
                                                                type="text"
                                                                placeholder="Select a product / service"
                                                                readOnly={product?.product_id ? true : false}
                                                            />
                                                        </div>
                                                        {products_dropdown != null && products_dropdown == index && (
                                                            <>
                                                                <Product_dropdown setProducts_dropdown={setProducts_dropdown} />
                                                            </>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            {/* index */}

                                            {/* description */}
                                            <div className=" col-span-1 border bg-none p-2  py-5 dark:border-none xl:col-span-2 ">
                                                <input
                                                    name="description"
                                                    placeholder="Description.."
                                                    type="text"
                                                    className={table_data_style + 'w-full border-none focus:outline-none'}
                                                    value={product?.description || ''}
                                                    onChange={(event) => handleInputChange(index, event)}
                                                />
                                            </div>

                                            <div className="col-span-1 grid  grid-cols-2 items-center xl:col-span-2 xl:grid-cols-5">
                                                {/* QTY*/}
                                                <div className="col-span-1 border  py-5 dark:border-black xl:col-span-2 ">
                                                    <label htmlFor="" className="not-sr-only px-2 text-xs xl:sr-only">
                                                        QTY
                                                    </label>
                                                    <input
                                                        className={table_data_style + '  w-full text-center'}
                                                        name="quantity"
                                                        value={product.quantity || ''}
                                                        onChange={(event) => handleInputChange(index, event)}
                                                        type="number"
                                                        size="5"
                                                        placeholder="0"
                                                    />
                                                </div>
                                                {/* rate */}
                                                <div className="col-span-1 border py-5 dark:border-black  xl:col-span-3 ">
                                                    <label htmlFor="" className="not-sr-only px-2 text-xs xl:sr-only">
                                                        Rate
                                                    </label>
                                                    <input
                                                        className={table_data_style + '  w-full text-center'}
                                                        name="price"
                                                        // value={current_exchange_rate ? (current_exchange_rate * product.price) : product.price }
                                                        value={product.price || ''}
                                                        onChange={(event) => handleInputChange(index, event)}
                                                        type="number"
                                                        size="5"
                                                        placeholder="0.00"
                                                    />
                                                </div>
                                            </div>

                                            <div className="col-span-1 grid grid-cols-12 items-center xl:col-span-2">
                                                {/* Discount */}
                                                <div className="relative col-span-7 border dark:border-black  xl:h-full ">
                                                    <label htmlFor="" className="not-sr-only px-2 text-xs xl:sr-only">
                                                        Discount
                                                    </label>
                                                    {!isDiscount && <div className="absolute inset-0 z-50 cursor-not-allowed bg-white/50  dark:bg-dark"></div>}
                                                    <div className=" flex h-full w-full items-center justify-between">
                                                        <div className="flex w-[40%] flex-wrap items-center justify-center rounded-md  p-1">
                                                            <div className="">
                                                                <Discount_type disabled={false} form_obj={form_obj} index={index} func={add_discount_type} product={product} field={'discount_type'} />
                                                            </div>
                                                            {product.discount_type == '%' ? (
                                                                <span className="m-1 flex items-center justify-center rounded-md  text-[10px] ">{`${currency_symbol}${(
                                                                    (product.quantity * product.price * product.discount) /
                                                                    100
                                                                ).toFixed(2)}`}</span>
                                                            ) : null}
                                                        </div>

                                                        <div className="flex h-full w-[60%] items-center border-l bg-light_pink py-4 dark:border-l-black dark:bg-transparent">
                                                            <input
                                                                className={table_data_style + ' mt-2 w-full text-center'}
                                                                name="discount"
                                                                value={product.discount || ''}
                                                                disabled={false}
                                                                onChange={(event) => handleInputChange(index, event)}
                                                                type="number"
                                                                size="10"
                                                                placeholder="0.00"
                                                            />
                                                        </div>
                                                    </div>

                                                    {/* discount portiion //////////////////////////////// */}
                                                </div>
                                                {/* net Amount */}
                                                <div className="col-span-5 h-full border dark:border-black">
                                                    <label htmlFor="" className="not-sr-only px-2 text-xs xl:sr-only">
                                                        Net Amount
                                                    </label>
                                                    <p className="flex h-full items-center justify-center text-center">{netAmountAfterDiscount(product) || 0.0}</p>
                                                </div>
                                            </div>

                                            <div className="col-span-1 grid grid-cols-2 items-center xl:col-span-3">
                                                {/* vat */}
                                                <div className="relative border dark:border-black  xl:h-full ">
                                                    <label htmlFor="" className="not-sr-only px-2 text-xs xl:sr-only">
                                                        VAT
                                                    </label>
                                                    {!isVat && <div className="absolute inset-0 z-50 cursor-not-allowed  bg-white/50"></div>}
                                                    <div className=" flex h-full w-full items-center justify-between ">
                                                        <div className="flex w-[50%] items-center justify-center">
                                                            <div>
                                                                <Tax_dropdown1
                                                                    func={(a, b, c) => {
                                                                        add_tax(a, b, c);
                                                                    }}
                                                                    disabled={false}
                                                                    defaultValue={product?.sales_tax}
                                                                    index={index}
                                                                    product={product}
                                                                    currency_symbol={currency_symbol}
                                                                    partOfList={true}
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="flex h-full w-[50%] items-center border-l bg-light_pink py-5 dark:border-l-dark dark:bg-transparent">
                                                            <p className="mx-auto text-center">
                                                                {product ? (
                                                                    <> {`${currency_symbol || ''}${((product?.quantity * product?.price * product?.sales_tax_value) / 100).toFixed(1) || ''}`}</>
                                                                ) : (
                                                                    ''
                                                                )}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                                {/* amount */}
                                                <div className=" h-full  border text-center dark:border-black">
                                                    <label htmlFor="" className="not-sr-only px-2 text-xs  xl:sr-only">
                                                        Amount
                                                    </label>
                                                    <div className="flex h-full items-center">
                                                        <input className={`${table_data_style} block w-full text-center`} type="text" name="amount" value={product.amount} readOnly size="8" />
                                                        {product?.amount && invoice_form ? (
                                                            <div className=" w-full pr-3">
                                                                {' '}
                                                                {/* <div
                                                                    className="m-1 mx-2 flex w-full cursor-pointer items-center gap-3 rounded-md border border-slate-300 bg-[#EFF0F6] dark:border-white dark:bg-dark md:w-[50%]"
                                                                    title={`This is the amount in customer currency with ${current_exchange_rate} applied`}
                                                                >
                                                                    <span className="  px-3 py-2 text-[14px] text-black dark:text-white">{getCurrencySymbol(customer_currency) || ''}</span>
                                                                    <p className="flex w-full items-center rounded-r-md bg-white px-4 py-2 font-helvatica text-[13px] text-blue dark:bg-black  dark:text-white">
                                                                     
                                                                        {Number((product?.amount * current_exchange_rate).toFixed(2))}
                                                                    </p>
                                                                </div> */}
                                                                {/* <div
                                                                    title={`This is the amount in customer currency with ${current_exchange_rate} applied`}
                                                                    className="flex w-[120px] items-center  gap-3 overflow-hidden rounded-md border border-slate-300 bg-[#eff0f6]  dark:border-dark dark:bg-dark "
                                                                >
                                                                    <span className="block rounded-l-md  py-1 pl-2 text-[14px] dark:text-dark-light">{getCurrencySymbol(customer_currency) || ''}</span>

                                                                    <input
                                                                        value={Number((product?.amount * current_exchange_rate).toFixed(2))}
                                                                        readOnly={true}
                                                                        className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                                                                    />
                                                                </div> */}
                                                            </div>
                                                        ) : (
                                                            <></>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* buttons */}
                                            <div className="absolute right-[-55px] top-[13px] flex items-center justify-start gap-1 ">
                                                <>
                                                    <div className="dropdown  cursor-pointer">
                                                        <Dropdown placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`} btnClassName=" dropdown-toggle " button={<>{threedots}</>}>
                                                            <ul className="absolute  -right-10 top-4 !min-w-[210px] cursor-pointer text-[12px] ">
                                                                {/* <li className="group mx-3 rounded-[6px] hover:bg-primary ">
                                                                    <button className="whitespace-nowrap border-b pb-3 group-hover:text-white " type="button">
                                                                        Show Additional Information
                                                                    </button>
                                                                </li> */}

                                                                <li className="group mx-3 mt-2 rounded-[6px] hover:bg-primary ">
                                                                    <button onClick={() => cloneProductRow(index)} className="whitespace-nowrap border-b pb-1 group-hover:text-white " type="button">
                                                                        Clone
                                                                    </button>
                                                                </li>
                                                                <li className="group mx-3 mt-2 rounded-[6px] hover:bg-primary ">
                                                                    <button
                                                                        onClick={() => {
                                                                            addProductRow();
                                                                        }}
                                                                        className="whitespace-nowrap group-hover:text-white "
                                                                        type="button"
                                                                    >
                                                                        Insert New Row
                                                                    </button>
                                                                </li>
                                                                {/* <li className="group mx-3 mt-2 rounded-[6px] hover:bg-primary ">
                                                                    <button className="whitespace-nowrap group-hover:text-white  " type="button">
                                                                        Insert Items in Bulk
                                                                    </button>
                                                                </li>
                                                                <li className="group mx-3 mt-2 rounded-[6px] hover:bg-primary ">
                                                                    <button className="whitespace-nowrap group-hover:text-white  " type="button">
                                                                        Insert New Header
                                                                    </button>
                                                                </li> */}
                                                            </ul>
                                                        </Dropdown>
                                                    </div>
                                                    {index > 0 ? (
                                                        <>
                                                            {' '}
                                                            <button
                                                                type="button"
                                                                onClick={() => removeProductRow(index)}
                                                                // className="absolute border border-red-800 "
                                                            >
                                                                <IconTrashLines onClick={() => removeProductRow(index)} className="h-6 w-6 text-danger" />
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <></>
                                                    )}
                                                </>
                                            </div>
                                        </tr>
                                    </>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="mb-4 flex flex-col-reverse items-center justify-center gap-10 md:gap-10 xl:flex-row xl:items-start xl:justify-between">
                <div className=" flex w-full flex-col dark:bg-transparent md:w-[60%]">
                    {/* ------------------------------------------------------------- add row ----------------------------------------------------------------------------- */}
                    <div className="mt-5 flex h-fit w-full flex-wrap justify-center gap-4 xl:justify-normal">
                        <button
                            onClick={() => {
                                addProductRow();
                            }}
                            type="button"
                            className="btn btn-primary"
                        >
                            <i className="mr-2">{SideBarPlus}</i> Add new
                        </button>
                        <button
                            onClick={() => {
                                clearAllListsItems();
                            }}
                            type="button"
                            className="btn btn-outline-primary"
                        >
                            <i className="mr-2">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="2" viewBox="0 0 16 2" fill="true">
                                    <path d="M1.66602 0.793457H14.666" stroke="currentColor" stroke-width="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </i>{' '}
                            Clear all rows
                        </button>
                        <button type="button" onClick={addSubtotalRow} className="btn btn-outline-primary">
                            <i className="mr-2">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="true">
                                    <path d="M1.35742 7.79346H14.3574" stroke="currentColor" stroke-width="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M7.85742 1.29346V14.2935" stroke="currentColor" stroke-width="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </i>{' '}
                            Add subtotal
                        </button>
                    </div>
                    {/* ------------------------------------------------------------- add row ----------------------------------------------------------------------------- */}

                    {/* ------------------------------------------------------------- detail inputs ----------------------------------------------------------------------------- */}

                    {isAttachFile && (
                        <div className="mt-8">
                            {/* <File_upload_input set_selected_file={set_selected_file} selected_file={selected_file} /> */}

                            <div className="flex items-center gap-2 pb-2">
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="20" viewBox="0 0 12 20" fill="none">
                                    <path
                                        d="M11.9885 13.3137C11.9885 14.9118 11.4379 16.2721 10.3366 17.3945C9.23528 18.5169 7.88804 19.0781 6.29486 19.0781C4.70167 19.0781 3.35126 18.5169 2.24363 17.3945C1.136 16.2721 0.581486 14.9115 0.580078 13.3127V4.09768C0.580078 2.9809 0.9643 2.03196 1.73274 1.25085C2.49978 0.469032 3.44204 0.078125 4.55952 0.078125C5.677 0.078125 6.61926 0.468681 7.3863 1.24979C8.15334 2.0309 8.53721 2.9802 8.53791 4.09768V12.8261C8.53791 13.4453 8.32152 13.9791 7.88874 14.4273C7.45667 14.8756 6.9296 15.0997 6.30752 15.0997C5.68545 15.0997 5.15063 14.8791 4.70308 14.4379C4.25552 13.9967 4.03174 13.4594 4.03174 12.8261V4.05651H5.0873V12.8261C5.0873 13.1631 5.20236 13.4503 5.43247 13.6874C5.66328 13.9253 5.94723 14.0442 6.2843 14.0442C6.62138 14.0442 6.90532 13.9253 7.13613 13.6874C7.36695 13.4496 7.48236 13.1624 7.48236 12.8261V4.07763C7.47813 3.25711 7.19595 2.5615 6.6358 1.99079C6.07636 1.41938 5.38426 1.13368 4.55952 1.13368C3.74111 1.13368 3.04937 1.42255 2.4843 2.00029C1.91852 2.57803 1.63563 3.27716 1.63563 4.09768V13.3127C1.63212 14.6166 2.08354 15.7274 2.98991 16.6451C3.89699 17.5634 5.00145 18.0226 6.3033 18.0226C7.58615 18.0226 8.67689 17.5634 9.57552 16.6451C10.4742 15.7267 10.927 14.6163 10.934 13.3137V4.05651H11.9896L11.9885 13.3137Z"
                                        fill="#888EA8"
                                    />
                                </svg>

                                <h2 className="text-[14px]">Attach File(s)</h2>
                            </div>

                            <GlobalFileEditComponent files={files} setFiles={setFiles} fetchedFiles={fetchedFiles} setFetchedFiles={setFetchedFiles} />

                            <h2 className="mt-1 text-[13px] text-[#837E86]">Maximum size: 20MB</h2>
                        </div>
                    )}

                    <div className="w-full ">
                        <div className="flex w-full flex-col lg:flex-row lg:gap-4">
                            <div className=" my-3 w-[90%] lg:my-7  ">
                                <label className="text-[14px] font-[600] dark:text-dark-light">Notes</label>
                                <Global_textarea_input
                                    errors={errors}
                                    // label={''}
                                    rows={'4'}
                                    cols={'30'}
                                    setValue={setValue}
                                    defaultValue={invoice_to_edit?.notes || ''}
                                    label_style={'text-black text-[14px] font-[400]'}
                                    name={'notes'}
                                    placeholder={'This will show up on the invoice.'}
                                    register={register}
                                    validation={false}
                                />
                            </div>
                            <div className=" my-3 w-[90%] lg:my-7">
                                <label className="text-[14px] font-[600] dark:text-dark-light">Statement Description</label>
                                <Global_textarea_input
                                    errors={errors}
                                    // label={'Statement Description'}
                                    label_style={'text-black text-[14px] font-[400]'}
                                    name={'description'}
                                    defaultValue={invoice_to_edit?.description || ''}
                                    rows={'4'}
                                    cols={'30'}
                                    placeholder={'If you send statements to customers, this will show up as description for the invoice.'}
                                    register={register}
                                    setValue={setValue}
                                    validation={false}
                                />
                            </div>
                        </div>
                    </div>
                    {/* ------------------------------------------------------------- ends here----------------------------------------------------------------------------- */}
                </div>

                {/* ----------------------------------------------------------------- payment part --------------------------------------------------------------------- */}
                <div className="mb-5 h-fit w-full max-w-[614px] rounded-b-[6px] p-4 shadow-md dark:bg-black">
                    <div className="mb-2 flex justify-between p-2">
                        <p className="font-helvatica text-[13px] text-black dark:text-white ">Discount</p>
                        <div className="flex w-[130px] items-center  gap-3 overflow-hidden rounded-md border border-slate-300 bg-[#eff0f6]  dark:border-dark dark:bg-dark ">
                            <span className="block rounded-l-md py-1 pl-2 text-[14px] dark:text-dark-light">{currency_symbol}</span>

                            <input
                                value={total_discount}
                                readOnly={true}
                                className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                            />
                        </div>
                    </div>

                    <div className="mb-2 flex justify-between p-2">
                        <p className="font-helvatica text-[13px] text-black dark:text-white">Sub Total</p>
                        <div className="flex w-[130px] items-center  gap-3 overflow-hidden rounded-md border border-slate-300 bg-[#eff0f6]  dark:border-dark dark:bg-dark ">
                            <span className="block rounded-l-md  py-1 pl-2 text-[14px] dark:text-dark-light">{currency_symbol}</span>

                            <input
                                value={netAmount}
                                readOnly={true}
                                className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                            />
                        </div>
                    </div>

                    <div className="mb-2 flex justify-between p-2">
                        <p className="font-helvatica text-[13px] text-black dark:text-white">VAT Summary</p>
                        <div className="flex w-[130px] items-center gap-3  overflow-hidden rounded-md border border-slate-300 bg-[#eff0f6]  dark:border-dark dark:bg-dark ">
                            <span className="block rounded-l-md  py-1 pl-2 text-[14px] dark:text-dark-light">{currency_symbol}</span>

                            <input
                                value={total_tax}
                                readOnly={true}
                                className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                            />
                        </div>
                    </div>

                    <div className="mb-2 mt-4 flex flex-wrap items-center justify-between gap-2 p-2 md:mt-0 md:flex-nowrap md:gap-0 ">
                        <div>
                            <p className="font-helvatica text-[13px] text-black dark:text-white">Shipping Charges</p>

                            {can_vat_shipping_cost && (
                                <>
                                    <div className="mt-2 hidden  items-center gap-1 text-[10px] font-semibold text-primary md:flex">
                                        {/* {plusadd} */}
                                        VAT on Shipping Charges
                                    </div>
                                    <div className="my-1 flex items-center justify-between rounded border bg-white px-2 dark:bg-black">
                                        <Tax_dropdown1
                                            func={(a, b, c) => {
                                                addVatOnShippingCharge(c);
                                            }}
                                            defaultValue={vat_shipping_charge?.id}
                                        />
                                        <IconCaretDown />
                                    </div>
                                </>
                            )}
                        </div>

                        <div className="flex w-full items-center justify-between gap-4 md:w-[60%] ">
                            <input
                                type="number"
                                name="shippingcost"
                                value={shipping_cost || ''}
                                // onChange={(event) => handleInputChange2(event)}
                                onChange={(e) => {
                                    setShipping_cost(parseFloat(validateNumber(e.target.value)));
                                }}
                                placeholder='0'
                                className="mx-2 w-[100px]  rounded-md  border border-slate-300  bg-white px-2 py-2  outline-none dark:border-dark dark:bg-black md:w-[150px]"
                            />

                            <div className="flex  w-[130px]  items-center gap-3 overflow-hidden rounded-[5px] border bg-[#EFF0F6] dark:border-dark dark:bg-dark">
                                <span className="block rounded-l-[6px] py-2 pl-2  text-[14px] dark:text-dark-light">{currency_symbol}</span>

                                <input
                                    value={shipping_cost.toFixed(2)}
                                    readOnly={true}
                                    className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mb-2 mt-4 flex w-full flex-wrap items-center justify-between gap-2 p-2 md:mt-0 md:flex-nowrap md:gap-0">
                        <div className="flex items-center gap-1">
                            <p className="font-helvatica text-[13px] text-black dark:text-white">Adjustment</p>
                            <Tippy content="Add any other +ve or -ve charges that need to be applied to adjust the total amount of the transaction Eg. +10 or -10.">
                                <button type="button" className="">
                                    {infotooltip}
                                </button>
                            </Tippy>
                        </div>{' '}
                        <div className="flex w-full items-center justify-between gap-4 md:w-[60%]">
                            <input
                                type="number"
                                name="adjustment"
                                placeholder='0'
                                value={adjustment || ''}
                                // onChange={(event) => handleInputChange2(event)}
                                onChange={(e) => {
                                    setAdjustment(parseFloat(e.target.value || 0));
                                }}
                                className="mx-2 w-[100px] rounded-md  border  border-slate-300 bg-white px-2  py-2 outline-none dark:border-dark dark:bg-black md:w-[150px]"
                            />

                            <div className="flex w-[130px] items-center  gap-3 rounded-md  border border-slate-300  bg-[#eff0f6] dark:border-dark dark:bg-dark ">
                                <span className="rounded-l-md bg-[#eff0f6] py-1 pl-2 text-[14px] dark:bg-dark dark:text-dark-light">{currency_symbol}</span>
                                {/* {netAmount + shipping_cost} */}

                                <input
                                    value={adjustment.toFixed(2)}
                                    readOnly={true}
                                    className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mb-2  flex justify-between p-2">
                        <p className="font-helvatica text-[13px] text-black dark:text-white">Total</p>
                        <div className="flex w-[130px] items-center  gap-3 overflow-hidden rounded-md border border-slate-300 bg-[#eff0f6]  dark:border-dark dark:bg-dark ">
                            <span className="block rounded-l-md  py-1 pl-2 text-[14px] dark:text-dark-light">{currency_symbol}</span>

                            <input
                                value={(Number(netAmount) + Number(adjustment) + Number(shipping_cost)).toFixed(2)}
                                readOnly={true}
                                className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                            />
                        </div>
                    </div>

                    {/* 
                    <div className="mb-4 flex items-center justify-between p-2">
                        <p className="font-helvatica text-[13px] text-black">Deposit</p>

                        <div className=" w-full md:w-[20%]">
                            <input
                                type="number"
                                placeholder="0"
                                value={deposit}
                                onChange={(e) => {
                                    setDeposit(parseFloat(validateNumber(e.target.value)));
                                }}
                                className="mx-2  w-[100%]  rounded-md  border border-slate-300 bg-white px-2 py-2 outline-none"
                            />
                        </div>
                    </div> */}

                    <div className="flex items-center justify-between p-2">
                        <p className="font-helvatica text-[13px] text-black  dark:text-white">Balance due</p>

                        <div className="flex w-[130px] items-center  gap-3 rounded-md border  border-slate-300 bg-[#eff0f6] dark:border-dark dark:bg-dark">
                            <span className="block rounded-l-md  py-2 pl-2 text-[14px] dark:text-dark-light">{currency_symbol}</span>

                            <input
                                value={second_last_balance_due.toFixed(2)}
                                readOnly={true}
                                className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                            />
                        </div>
                    </div>

                    {/* {invoice_form ? (
                        <>
                            <div className="mt-3 rounded-md px-2 py-2 ">
                                <div className="flex cursor-pointer items-center justify-between">
                                    <p className="font-helvatica text-[13px] text-blue">Record Payment</p>

                                    <i className="m-1">{down_arrow}</i>
                                </div>
                              

                                {rc_payments?.map((obj, index) => {
                                    return (
                                        <>
                                            <div className="relative m-1 my-2 flex items-center ">
                                                <div className="w-full">
                                                    <Rc_payment_dropdowns
                                                        className="my-1 flex w-full items-center justify-between  rounded-lg border border-slate-300 p-2  text-[12px]"
                                                        defaultValue={obj?.paymode || pay_methods[0]}
                                                        placeholder={'payment mode'}
                                                     
                                                        options={pay_methods}
                                                        set_func={(val) => {
                                                            add_rc_amounts(index, val, 'paymode');
                                                        }}
                                                    />
                                                </div>
                                                <div className="w-full">
                                                    <Rc_payment_dropdowns
                                                        className="my-1 flex w-full items-center justify-between  rounded-lg border border-slate-300 p-2 text-[12px]"
                                                        defaultValue={obj?.deposit || deposit_methods[0]}
                                                        placeholder={'deposit to'}
                                                        set_func={(val) => {
                                                            add_rc_amounts(index, val, 'deposit');
                                                        }}
                                                        options={deposit_methods}
                                                    />
                                                </div>
                                                <div className="flex w-full flex-col">
                                                    <input
                                                        value={obj?.amount}
                                                        onChange={(e) => {
                                                            add_rc_amounts(index, parseFloat(validateNumber(e.target.value)), 'amount');
                                                        }}
                                                        id={'rc_amount'}
                                                        type={'number'}
                                                        className={`my-1 w-full  rounded-lg border border-slate-300 p-2  text-[13px] outline-none`}
                                                        placeholder={'0'}
                                                    />
                                                </div>
                                                {index > 0 ? (
                                                    <>
                                                        <i
                                                            onClick={() => {
                                                                remove_rc_pay(index);
                                                            }}
                                                            className="absolute -right-4 -top-2 cursor-pointer rounded-full border border-slate-500 p-0.5"
                                                        >
                                                            {delete_svg}
                                                        </i>
                                                    </>
                                                ) : null}
                                            </div>
                                        </>
                                    );
                                })}
                            </div>
                        </>
                    ) : null} 

                    <div className="m-1 mb-3 p-1">
                        {invoice_form ? (
                            <button type="button" onClick={add_split_payment} className="rounded-md border border-slate-300 bg-[#eff0f6]   px-2 py-2 text-[13px]">
                                Add Split Payment
                            </button>
                        ) : (
                            <>
                                <div></div>
                            </>
                        )}
                    </div> */}

                    <div className="mt-5 border-t">
                        <div className="mt-5 flex flex-wrap items-center justify-between  gap-2 md:mt-5 md:flex-nowrap md:gap-0">
                            {' '}
                            <span className="mx-2 text-[15px] font-bold dark:text-white">Total Amount</span>
                            <div className="flex items-center gap-4">
                                <div className="flex w-[100px] items-center gap-3  rounded-md border border-slate-300 bg-[#4361EE] dark:border-dark md:w-[135px] ">
                                    <span className="block rounded-l-md py-2  pl-2 text-[14px] text-white  dark:text-dark-light">{currency_symbol}</span>

                                    <input
                                        value={balance}
                                        readOnly={true}
                                        className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                                    />
                                </div>
                                {invoice_form ? doublearrow : null}
                                {invoice_form ? (
                                    <>
                                        <div className="flex w-[100px] items-center gap-3  rounded-md border border-slate-300 bg-[#4361EE] dark:border-dark md:w-[135px] ">
                                            <span className="block rounded-l-md px-2.5 py-2  text-[14px] text-white dark:text-dark-light">
                                                {/* {currency_symbol} */}
                                                {getCurrencySymbol(customer_currency) || ''}
                                            </span>{' '}
                                            <input
                                                value={customer_balance}
                                                readOnly={true}
                                                className="w-full rounded-r-[6px] bg-white py-2 text-center font-helvatica text-[13px] outline-none  dark:bg-black dark:text-white "
                                            />
                                        </div>
                                    </>
                                ) : null}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* ----------------------------------------------------------------- ends here--------------------------------------------------------------------- */}
        </>
    );
};

export default Product_table;
