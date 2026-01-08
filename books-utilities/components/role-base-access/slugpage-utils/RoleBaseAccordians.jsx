import AnimateHeight from 'react-animate-height';
import { useState } from 'react';
import { dropdownaccordian, expense, income, payment, report, customer, tickbox, crossbox } from './role-base-svgs/RoleBaseSvgs';
import { useSelector } from 'react-redux';

export default function RoleBaseAccordians({ permissions, setSidebarOpen, seteditableAssignedScope }) {
    const [active2, setActive2] = useState(null);
    const currentRole = useSelector((state) => state.rbac.role);
    var isOwner = currentRole === 'owner';

    const togglePara2 = (id) => {
        setActive2(active2 === id ? null : id);
    };

    const getSVGByIndex = (index) => {
        switch (index) {
            case 0:
                return income;
            case 1:
                return payment;
            case 2:
                return expense;
            case 3:
                return customer;
            case 4:
                return report;
            default:
                return '';
        }
    };

    console.log(permissions);

    return (
        <div>
            <div className="mx-6 mb-5 mt-10">
                <div className="space-y-[14px] font-semibold">
                    {permissions?.map((item, index) => (
                        <div key={index} className=" relative rounded">
                            <button
                                type="button"
                                className={`flex w-full items-center gap-3 bg-gray-200   p-4  dark:bg-[#1b2e4b] ${active2 === item.id ? '!text-primary' : ''}`}
                                onClick={() => togglePara2(item.id)}
                            >
                                {getSVGByIndex(index)}
                                <h2 className="text-[18px] font-semibold">{item?.module?.name}</h2>
                                <div className={`ltr:ml-auto rtl:mr-auto ${active2 === item.id ? 'rotate-180' : ''}`}>{dropdownaccordian}</div>
                            </button>
                            <div>
                                <AnimateHeight duration={300} height={active2 === item.id ? 'auto' : 0}>
                                    <div>
                                        {isOwner && (
                                            <div className="absolute right-0 mt-3 flex items-end justify-end">
                                                <button
                                                    className="btn btn-primary"
                                                    onClick={() => {
                                                        seteditableAssignedScope(item);
                                                        setSidebarOpen(true);
                                                    }}
                                                >
                                                    Edit
                                                </button>
                                            </div>
                                        )}
                                        <div className="mb-14 ml-3  grid space-y-2   p-4 lg:grid-cols-2 2xl:grid-cols-3">
                                            {item?.scopes?.map((scopes, index) => (
                                                <div key={index} className="">
                                                    <div className="mt-10 flex gap-4">
                                                        {scopes?.enabled && !item?.disable ? tickbox : crossbox}

                                                        <div className="">
                                                            <h2 className="text-[18px] font-bold text-black dark:text-dark-light">{scopes?.name}</h2>
                                                            <h2 className="text-md mt-2 font-medium text-[#484848]">{scopes?.description}</h2>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </AnimateHeight>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
