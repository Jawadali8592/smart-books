import axios from 'axios';
import axios_interceptor from '../interceptor/axios_intercepter';
import { ErrorParserFn } from '../helper_functions/errors/errorParser';

export async function add_company_fn({ url, payload }) {
    // let consoleurl = 'https://api.bryxo.one/console/org/v1/organization';
    // let consoleid;

    // if (payload.id) {
    //     consoleid = payload.id;
    // }

    // // throw new Error('testing');

    // if (!consoleid) {
    //     let Consoleapi = await axios
    //         .post(consoleurl, payload)
    //         .then((result) => {
    //             let data = result?.data.payload;
    //             consoleid = data.id;
    //         })
    //         .catch((err) => {
    //             if (err?.response?.data?.msg || err?.response?.data?.message) {
    //                 throw new Error(err?.response?.data?.msg || err?.response?.data?.message);
    //             } else {
    //                 throw new Error(err.message);
    //             }
    //         });
    // }

    let bookspayload = payload;
    // if (!consoleid) {
    //     throw new Error('Console org not created');
    // }
    // bookspayload.id = consoleid;
    // console.log(bookspayload);
    let api = await axios
        .post(url, bookspayload)
        .then((result) => {
            return result?.data;
        })
        .catch((err) => {
            ErrorParserFn(err);
        });
    // console.log(api);

    return api;
}

export async function default_company_change_fn({ url, payload }) {
    //   console.log(payload);
    let api = await axios
        .post(url, payload)
        .then((result) => {
            return {
                status: 200,
                msg: result?.data?.msg || 'success',
                // company_id: result?.data.company_id,
            };
        })
        .catch((err) => {
            ErrorParserFn(err);
        });
    // console.log(api);

    return api;
}

export async function fetchuser_companies(url, q) {
    // console.log(url, q);
    let api = await axios
        .get(url, { params: q })
        .then((result) => {
            return result.data;
        })
        .catch((err) => {
            ErrorParserFn(err);
        });
    // console.log(api);

    return api;
}

// export async function add_customer_api({ url, payload }) {
//     //   console.log(payload);
//     let api = await axios_interceptor
//         .post(url, payload)
//         .then((result) => {
//             return {
//                 status: 200,
//                 msg: result?.data?.msg || 'success',
//                 payload: result?.data.payload,
//                 // company_id: result?.data.company_id,
//             };
//         })
//         .catch((err) => {
//             if (err?.response?.data?.msg || err?.response?.data?.message) {
//                 throw new Error(err?.response?.data?.msg || err?.response?.data?.message);
//             } else {
//                 throw new Error(err.message);
//             }
//         });
//     // console.log(api);

//     return api;
// }

// export async function get_count_for_generateID(url, q) {
//     let api = await axios_interceptor
//         .get(url, { params: q })
//         .then((result) => {
//             // console.log(result.data)
//             return result.data;
//         })
//         .catch((err) => {
//             console.log(err);
//             console.log('err');
//             if (err?.response?.data?.msg || err?.response?.data?.message) {
//                 throw new Error(err?.response?.data?.msg || err?.response?.data?.message);
//                 // return err?.response?.data?.msg || err?.response?.data?.message;
//             } else {
//                 throw new Error(err.message);
//                 // return err.message;
//             }
//         });
//     // console.log(api);

//     return api;
// }
