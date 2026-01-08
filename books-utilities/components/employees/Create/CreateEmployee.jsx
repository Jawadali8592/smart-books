import revalidate from '@/books-utilities/utils/actions/revalidations';
import { upload_api_template_fn } from '@/books-utilities/utils/All_apis/upload_apis/upload_api_template';
import { create_employees_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import { email_validation_required } from '@/books-utilities/utils/validations/input_vaildations';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import Dynamic_btn from '../../global/Dynamic_btn';
import { rq_get_employees_key } from '@/books-utilities/utils/react_query_keys/ALL_rq_keys';

const CreateEmployee = ({ onClose, onCreateEmployee }) => {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        watch,
        getValues,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: ({ url, payload }) => upload_api_template_fn({ url, payload }),
        onError: (error, variables, context) => {
            // I will fire first
            toast.error(error.message);
        },
        onSuccess: async (data, variables, context) => {
            queryClient.invalidateQueries({ queryKey: [rq_get_employees_key] });
            let newEmployee = data?.payload;
            // console.log(newEmployee?.employee)
            onCreateEmployee(newEmployee);
            // await revalidate();
            // router.refresh();
            toast.success(`${data?.msg}`);
            close();
        },
    });

    const onSubmit = (data) => {
        mutation.mutate({
            url: `${process.env.BACKEND_URL}${create_employees_api_path}`,
            payload: data,
        });
    };

    const Submit = () => {
        handleSubmit((data) => onSubmit(data))();
    };

    const close = () => {
        // onClose ///////////////////
        onClose();
    };
    return (
        <>
            <div>
                <div className="p-5">
                    <form>
                        <div className=" max-w-[330px]">
                            <GlobalTextInput label={'Email*'} name={'email'} register={register} validation={email_validation_required} setValue={setValue} errors={errors} placeholder={'Email'} />
                        </div>
                        <div className=" mt-3 max-w-[330px]">
                            <GlobalTextInput label={'Name*'} name={'name'} register={register} validation={true} setValue={setValue} errors={errors} placeholder={'Name'} />
                        </div>
                        <div className="mt-5 flex items-center justify-between gap-4">
                            <button
                                type="button"
                                onClick={() => {
                                    close();
                                }}
                                className="btn btn-danger"
                            >
                                Cancel
                            </button>
                            <Dynamic_btn
                                type={'button'}
                                text={'Save'}
                                onClick={() => {
                                    Submit();
                                }}
                                loading={mutation.isPending}
                                disabled={mutation.isPending}
                            />
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default CreateEmployee;
