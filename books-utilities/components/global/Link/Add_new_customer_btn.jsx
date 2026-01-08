import top_up_modal_hook from '@/books-utilities/context/top_up_modal_states';
import Context from '@/books-utilities/utils/context';
// import { add_new_customer_key } from "@/utils/react_query_keys/ALL_rq_keys";
import React, { useContext } from 'react';

export default function Add_new_customer_btn({ btnstyle, text_style, text, icon, keycode }) {
    const { message, setMessage } = useContext(Context);
    const { top_up_modal_key, set_top_up_modal_state } = top_up_modal_hook();
    // console.log(keycode)

    // const queryClient = new QueryClient();

    // async function get() {
    //   const data = queryClient.getQueryData(add_new_customer_key);
    //   return data;
    //   // return { name: "muneeb" };
    // }
    // const { data } = useQuery({ queryKey: ["kkkk"], queryFn: get });
    // console.log(data);

    function add_new_customer(codekey) {
        setMessage({ key: codekey });
        // set_top_up_modal_state(codekey);

        // queryClient.setQueryData(add_new_customer_key, () => {
        //   return { name: "open" };
        // });

        // await queryClient.invalidateQueries({
        //   queryKey: ["kkkk"],
        //   refetchType: "active",
        // });
        //  const data = queryClient.getQueryState(add_new_customer_key);
        //  console.log(data)
    }

    return (
        <>
            <button
                onClick={() => {
                    add_new_customer(keycode);
                }}
                type="button"
                className={btnstyle}
            >
                <i className="pr-1">{icon}</i> <span className={text_style}>{text}</span>
            </button>
        </>
    );
}
