'use client';
import axios from 'axios';
import Link from 'next/link';
import { toast } from 'sonner';
import { arrow } from '@/insightsutils/SVG';
import { Loader } from '@mantine/core';
import { useRouter } from 'next/navigation';
import { DataTable } from 'mantine-datatable';
import IconEye from '@/components/icon/icon-eye';
import React, { useEffect, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { usePathname, useSearchParams } from 'next/navigation';
import IconTrashLines from '@/components/icon/icon-trash-lines';
import revalidate from '@/books-utilities/utils/actions/revalidations';
import { send_files } from '@/books-utilities/utils/paths/Backend_paths';
import IconCloudDownload from '@/components/icon/icon-cloud-download';
import ItemsNotFoundGlobal from '@/books-utilities/components/global/ItemsNotFoundGlobal';
import useContactModule from '@/store/module-hooks/ContactAccess';

export default function Documentable({ files, customer_id }) {
    const { push } = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [isMount, setIsMount] = useState(true);
    const [activeIndex, setActiveIndex] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsMount(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, [files]);

    useEffect(() => {
        push(`${pathname}?module=${searchParams.get('module')}&&page=${1}`);
    }, [isMount]);

    const deleteFile = async (file) => {
        try {
            const fullUrl = `${process.env.BACKEND_URL}${send_files}${customer_id}`;
            const response = await axios.delete(fullUrl, {
                data: file,
            });

            if (response?.data?.success && response?.data?.message) {
                toast.success(response?.data?.message);

                await revalidate();
            }

            return response.data;
        } catch (error) {
            console.log(error);
        } finally {
            setActiveIndex(null);
        }
    };

    const mutation = useMutation({
        mutationFn: deleteFile,
        onSuccess: async (data) => {
            console.log(data);
        },
        onError: (err) => {
            console.log(err);
        },
    });

    async function handleDeleteClick(file, index) {
        setActiveIndex(index);
        mutation.mutate({ file });
    }

    var isEdit = useContactModule('edit_customer');

    return (
        <div className="relative">
            {isMount && (
                <div className="absolute inset-0 z-10  flex h-full items-center justify-center bg-white">
                    <Loader />
                </div>
            )}

            {files?.data?.length < 1 ? (
                <>
                    <div className="flex min-h-[550px] items-center justify-center">
                        <ItemsNotFoundGlobal text={'Upload Documents!'} />
                    </div>
                </>
            ) : (
                <div className="invoice-table mt-4">
                    <div className="datatables pagination-padding h-full min-h-[550px]">
                        <DataTable
                            className="table-hover whitespace-nowrap"
                            records={files?.data}
                            columns={[
                                {
                                    accessor: 'size',
                                    title: 'Size',
                                    sortable: true,
                                },
                                {
                                    accessor: 'file_type',
                                    title: 'Type',
                                    render: ({ file_type }) => <span>{file_type.length > 10 ? file_type.slice(0, 10) + '...' : file_type}</span>,
                                    sortable: true,
                                },
                                {
                                    accessor: 'id',
                                    title: 'ID',
                                    sortable: true,
                                    render: ({ id }) => <span>{id?.split('-')[0]}</span>,
                                },
                                {
                                    accessor: 'url',
                                    title: 'Name',
                                    render: ({ url }) => {
                                        return (
                                            <div className="flex items-center gap-2">
                                                <span>{url?.split('/')[4]?.split('-')[5]}</span>
                                                <Link href={url}>
                                                    <IconCloudDownload className="mb-1 cursor-pointer" />
                                                </Link>
                                            </div>
                                        );
                                    },
                                    sortable: true,
                                },
                                {
                                    accessor: 'createdAt',
                                    title: 'Upload At',
                                    render: ({ createdAt }) => <span>{new Date(createdAt).toLocaleDateString()}</span>,
                                    sortable: true,
                                },

                                ...(isEdit
                                    ? [
                                          {
                                              accessor: 'folder',
                                              title: 'Actions',
                                              sortable: false,
                                              textAlignment: 'center',
                                              render: (row, index) => {
                                                  const isDeletingThisRow = activeIndex === index;
                                                  return (
                                                      <div className="mx-auto flex w-max items-center gap-4">
                                                          <Link href={row?.url} target="_blank" className="flex hover:text-primary">
                                                              <IconEye />
                                                          </Link>
                                                          <button type="button" className="flex text-danger" onClick={() => handleDeleteClick(row, index)}>
                                                              {isDeletingThisRow ? (
                                                                  <span className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-transparent border-l-primary align-middle" />
                                                              ) : (
                                                                  <IconTrashLines />
                                                              )}
                                                          </button>
                                                      </div>
                                                  );
                                              },
                                          },
                                      ]
                                    : []),
                            ]}
                            highlightOnHover
                        />
                    </div>

                    <div className="flex items-center justify-end gap-2  px-4 pt-5">
                        <button
                            disabled={files?.page === 1}
                            onClick={() => push(`${pathname}?module=${searchParams.get('module')}&&page=${parseInt(files?.page) - 1}`)}
                            className="flex h-7 w-7  -rotate-180 cursor-pointer items-center gap-2 rounded-full bg-primary p-2 text-white disabled:cursor-not-allowed"
                        >
                            {arrow}
                        </button>

                        <div className="text-xs text-slate-600">
                            {files?.page} of {files?.pages}
                        </div>

                        <button
                            onClick={() => push(`${pathname}?module=${searchParams.get('module')}&&page=${parseInt(files?.page) + 1}`)}
                            disabled={files?.page === files?.pages}
                            className="flex h-7 w-7 cursor-pointer items-center gap-2 rounded-full bg-primary p-2 text-white disabled:cursor-not-allowed"
                        >
                            {arrow}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
