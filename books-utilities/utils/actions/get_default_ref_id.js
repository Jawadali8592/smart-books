

import { get_api_template } from "../All_apis/get_apis/get_api_template_file";
import { num_of_counts_api_path } from "../paths/Backend_paths";


async function get_default_ref_id_ssr(key) {
    let default_number = undefined;
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${num_of_counts_api_path}`, { table: key });
        default_number = data.payload?.new_id;
        // console.log(default_number)
    } catch (error) {
        console.log(error.message);
    }
    return (default_number)
}


export default get_default_ref_id_ssr;
