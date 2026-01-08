'use client';
import current_company_hook from '@/books-utilities/context/current_company_states';
import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';


const Currenciestable = () => {
    const { current_company } = current_company_hook();
    // console.log(current_company);
    let currency = getCurrencySymbol(current_company?.base_currency);
    return (
        <>
            {/* Skin: Striped  */}
            <div className="">
                <div className="mb-5 flex  items-center justify-between ">
                    <h5 className=" whitespace-nowrap text-[14px] font-semibold dark:text-white-light">Base Currency: GBP- Pound Sterling</h5>
                </div>

                <div className="table-responsive mb-5">
                    <table className="table-striped">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Symbol</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <div className="whitespace-nowrap">{current_company?.base_currency}</div>
                                </td>
                                <td>{currency}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default Currenciestable;
