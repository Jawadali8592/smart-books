import React from 'react'

// remmeber this cannot be used globally

const listing_table_custom = () => {
  return (
    <div>
           {/* <div className="flex w-full items-center bg-light_pink">
                                <div className="mx-2">
                                    <input type="checkbox" className="form-checkbox" />
                                </div>
                                <div className={list_heading_row_style + ' ' + `grid-cols-5`}>
                                    {table_headings?.map((value, index) => (
                                        <div key={index}>
                                            <span className={th_style}>{value.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {list?.map((obj, index) => (
                                <>
                                    <div className="flex w-full items-center">
                                    <div className="mx-2">
                                            <input type="checkbox" className="form-checkbox" />
                                        </div>
                                        <div
                                            className={list_row_style + ' ' + `grid-cols-5`}
                                            onClick={() => {
                                                open_item_page(obj?.id);
                                            }}
                                            key={index}
                                        >
                                            <span className={td_style}>{obj?.name ? obj?.name : null}</span>

                                            <span className={td_style}>{obj?.sales_desc ? obj?.sales_desc : null}</span>

                                            <span className={td_style}>{obj?.purchase_cost ? obj?.purchase_cost : null}</span>

                                            <span className={td_style}>
                                                {getCurrencySymbol(obj?.organization?.base_currency)} {obj?.sale_price ? obj?.sale_price : null}
                                            </span>

                                            <span className={td_style}>{obj?.unit ? obj?.unit : null}</span>
                                        </div>
                                    </div>
                                </>
                            ))} */}
    </div>
  )
}

export default listing_table_custom
