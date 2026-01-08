'use client';
import Dynamic_btn from '@/books-utilities/components/global/Dynamic_btn';
import { delete_api_template } from '@/books-utilities/utils/All_apis/delete_apis/delete_api_template_file';
import { getIdentityRedirectUrl } from '@/books-utilities/utils/helper_functions/identity/getIdentityRedirectUrl';
import { loggeduser, logout } from '@/books-utilities/utils/Logged_user';
import { logoutfromAllApps } from '@/books-utilities/utils/paths/Backend_paths';
import IconLogout from '@/components/icon/icon-logout';
import { useMutation } from '@tanstack/react-query';
import { redirect, useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const Logout_component = () => {
    const { refresh } = useRouter();
    async function logout_fn() {
       
        try {
            const triggerLogout = await logout();
            triggerLogout && toast.success('Logged out!');
        } catch (error) {
            console.log(error.message);
            toast.error('Something went wrong!');
        } finally {
            const redirectUrl = getIdentityRedirectUrl(window.location.href);
            window.location.assign(redirectUrl);
        }
    }

    const mutation = useMutation({
        mutationFn: ({ url, query }) => delete_api_template(url, query),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(`${error?.message}`);
        },
        onSuccess: async (data, variables, context) => {
            refresh();
            window.location.reload(true);
        },
    });

    async function LogoutFromAllApps() {
        const user_session = await loggeduser();
        // console.log(user_session?.user?.id);
        mutation.mutate({
            url: `${process.env.BRYXOID_BACKEND}${logoutfromAllApps}`,
            query: { userID: user_session?.user?.id },
        });
    }
    return (
        <>
            <div>
                <div>
                    <button
                        onClick={() => {
                            logout_fn();
                        }}
                        className="flex w-fit rounded-md bg-danger/10 !py-2 px-[10px] text-danger"
                    >
                        <IconLogout className="h-4.5 w-4.5 shrink-0 rotate-90 ltr:mr-2 rtl:ml-2" />
                        Sign Out
                    </button>
                </div>
                <div className="mt-1">
                    <Dynamic_btn
                        className={'flex w-fit rounded-md bg-danger/10 !py-2 px-[10px] text-danger'}
                        onClick={() => {
                            LogoutFromAllApps();
                        }}
                        loading={mutation.isPending}
                        disabled={mutation.isPending}
                        icon={<IconLogout className="h-4.5 w-4.5 shrink-0 rotate-90 ltr:mr-2 rtl:ml-2" />}
                        text={'Sign Out from All Apps'}
                    />
                </div>
            </div>
        </>
    );
};

export default Logout_component;
