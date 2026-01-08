import Dropdown from '@/components/dropdown';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import AnimateHeight from 'react-animate-height';
import { useState } from 'react';

import { ToggleExportListings } from '@/store/themeConfigSlice';
import IconPrinter from '@/components/icon/icon-printer';
import IconFile from '@/components/icon/icon-file';
import listingsData_global_state from '@/books-utilities/context/ListingsDataHook';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { toast } from 'sonner';

const ExportListsComponent = () => {
    const [active, setActive] = useState('');
    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    const dispatch = useDispatch();
    // const ExportListings = useSelector((state) => state.themeConfig.exportListings);
    const { listingsData } = listingsData_global_state();
    // console.log(ExportListings);

    const capitalize = (text) => {
        return text
            .replace('_', ' ')
            .replace('-', ' ')
            .toLowerCase()
            .split(' ')
            .map((s) => s.charAt(0).toUpperCase() + s.substring(1))
            .join(' ');
    };

    const exportTable = (type) => {
        let { HeadRowData, recordsData } = listingsData;
        let columns = HeadRowData?.map((obj) => obj?.accessor);
        let columnsTitles = HeadRowData?.map((obj) => obj?.title);

        let records = recordsData;
        let filename = 'table';

        if(!recordsData || recordsData?.length == 0){
            toast.error('No Data Provided')
            return
        }

        let newVariable;
        newVariable = window.navigator;

        if (type === 'csv') {
            let coldelimiter = ';';
            let linedelimiter = '\n';
            let result = columnsTitles
                .map((d) => {
                    return capitalize(d);
                })
                .join(coldelimiter);
            result += linedelimiter;
            records.map((item) => {
                columns.map((d, index) => {
                    if (index > 0) {
                        result += coldelimiter;
                    }
                    let val = item[d] ? item[d] : '';
                    result += val;
                });
                result += linedelimiter;
            });

            if (result == null) return;
            if (!result.match(/^data:text\/csv/i) && !newVariable.msSaveOrOpenBlob) {
                var data = 'data:application/csv;charset=utf-8,' + encodeURIComponent(result);
                var link = document.createElement('a');
                link.setAttribute('href', data);
                link.setAttribute('download', filename + '.csv');
                link.click();
            } else {
                var blob = new Blob([result]);
                if (newVariable.msSaveOrOpenBlob) {
                    newVariable.msSaveBlob(blob, filename + '.csv');
                }
            }
        } else if (type === 'print') {
            var rowhtml = '<p>' + filename + '</p>';
            rowhtml +=
                '<table style="width: 100%; " cellpadding="0" cellcpacing="0"><thead><tr style="color: #515365; background: #eff5ff; -webkit-print-color-adjust: exact; print-color-adjust: exact; "> ';
            columnsTitles.map((d) => {
                rowhtml += '<th>' + capitalize(d) + '</th>';
            });
            rowhtml += '</tr></thead>';
            rowhtml += '<tbody>';

            records.map((item) => {
                rowhtml += '<tr>';
                columns.map((d) => {
                    let val = item[d] ? item[d] : '';
                    rowhtml += '<td>' + val + '</td>';
                });
                rowhtml += '</tr>';
            });

            rowhtml +=
                '<style>body {font-family:Arial; color:#495057;}p{text-align:center;font-size:18px;font-weight:bold;margin:15px;}table{ border-collapse: collapse; border-spacing: 0; }th,td{font-size:12px;text-align:left;padding: 4px;}th{padding:8px 4px;}tr:nth-child(2n-1){background:#f7f7f7; }</style>';
            rowhtml += '</tbody></table>';
            var winPrint = window.open('', '', 'left=0,top=0,width=1000,height=600,toolbar=0,scrollbars=0,status=0');
            winPrint.document.write('<title>Print</title>' + rowhtml);
            winPrint.document.close();
            winPrint.focus();
            winPrint.print();
        } else if (type === 'txt') {
            let coldelimiter = ',';
            let linedelimiter = '\n';
            let result = columnsTitles
                .map((d) => {
                    return capitalize(d);
                })
                .join(coldelimiter);
            result += linedelimiter;
            records.map((item) => {
                columns.map((d, index) => {
                    if (index > 0) {
                        result += coldelimiter;
                    }
                    let val = item[d] ? item[d] : '';
                    result += val;
                });
                result += linedelimiter;
            });

            if (result == null) return;
            if (!result.match(/^data:text\/txt/i) && !newVariable.msSaveOrOpenBlob) {
                var data1 = 'data:application/txt;charset=utf-8,' + encodeURIComponent(result);
                var link1 = document.createElement('a');
                link1.setAttribute('href', data1);
                link1.setAttribute('download', filename + '.txt');
                link1.click();
            } else {
                var blob1 = new Blob([result]);
                if (newVariable.msSaveOrOpenBlob) {
                    newVariable.msSaveBlob(blob1, filename + '.txt');
                }
            }
        }
    };

    const togglePara = (value) => {
        setActive((oldValue) => {
            return oldValue === value ? '' : value;
        });
    };

    return (
        <>
            <div className="rounded  ">
                <button type="button" className={`flex w-full items-center p-2 text-white-dark dark:bg-[#1b2e4b] ${active === '1' ? '!text-primary' : ''}`} onClick={() => togglePara('1')}>
                    Export
                    <div className={`ltr:ml-auto rtl:mr-auto ${active === '1' ? 'rotate-180' : ''}`}>
                        <IconCaretDown />
                    </div>
                </button>
                <div>
                    <AnimateHeight duration={300} height={active === '1' ? 'auto' : 0}>
                        <div className=" text-[13px] text-white-dark ">
                            <li className="mx-2  rounded-[6px] hover:bg-primary ">
                                <button type="button" onClick={() => exportTable('csv')} className=" hover:!text-white">
                                    <IconFile className="h-5 w-5 ltr:mr-2 rtl:ml-2" />
                                    CSV
                                </button>
                            </li>
                            <li className="mx-2  rounded-[6px] hover:bg-primary ">
                                <button type="button" onClick={() => exportTable('txt')} className="hover:!text-white">
                                    <IconFile className="h-5 w-5 ltr:mr-2 rtl:ml-2" />
                                    TXT
                                </button>
                            </li>
                            <li className="mx-2  rounded-[6px] hover:bg-primary ">
                                <button type="button" onClick={() => exportTable('print')} className="hover:!text-white">
                                    <IconPrinter className="ltr:mr-2 rtl:ml-2" />
                                    PRINT
                                </button>
                            </li>
                        </div>
                    </AnimateHeight>
                </div>
            </div>
        </>
    );
    // return (
    //     <>
    //         <div className="flex flex-col gap-5 md:flex-row md:items-center">
    //             <div className="dropdown">
    //                 <Dropdown
    //                     placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
    //                     btnClassName="btn btn-outline-primary dropdown-toggle"
    //                     button={
    //                         <>
    //                             Export
    //                             <span>
    //                                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
    //                                     <path d="M5.83398 8.33398L10.0007 12.5007L14.1673 8.33398" stroke="currentColor" stroke-width="1.5" strokeLinecap="round" strokeLinejoin="round" />
    //                                 </svg>
    //                             </span>
    //                         </>
    //                     }
    //                 >
    //                     <ul className="!min-w-[170px]">
    //                         <li className="mx-2  rounded-[6px] hover:bg-primary ">
    //                             <button type="button" onClick={() => exportTable('csv')} className=" hover:!text-white">
    //                                 <IconFile className="h-5 w-5 ltr:mr-2 rtl:ml-2" />
    //                                 CSV
    //                             </button>
    //                         </li>
    //                         <li className="mx-2  rounded-[6px] hover:bg-primary ">
    //                             <button type="button" onClick={() => exportTable('txt')} className="hover:!text-white">
    //                                 <IconFile className="h-5 w-5 ltr:mr-2 rtl:ml-2" />
    //                                 TXT
    //                             </button>
    //                         </li>
    //                         <li className="mx-2  rounded-[6px] hover:bg-primary ">
    //                             <button type="button" onClick={() => exportTable('print')} className="hover:!text-white">
    //                                 <IconPrinter className="ltr:mr-2 rtl:ml-2" />
    //                                 PRINT
    //                             </button>
    //                         </li>
    //                     </ul>
    //                 </Dropdown>
    //             </div>
    //         </div>
    //     </>
    // );
};

export default ExportListsComponent;
