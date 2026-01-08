// import axios_interceptor from '@/books-utilities/utils/interceptor/axios_intercepter';
// import axios from 'axios';

// export async function add_invoice_api({ url, payload }) {
//     console.log(url, payload);
//     let api = await axios_interceptor
//         .post(url, payload)
//         .then((result) => {
//             return result.data;
//         })
//         .catch((err) => {
//              if (err?.response?.data?.msg || err?.response?.data?.message) {
//                 throw new Error(err?.response?.data?.msg || err?.response?.data?.message);
//             } else {
//                 throw new Error(err.message);
//             }
//         });
//     // console.log(api);

//     return api;
// }

// export async function add_product_api({ url, payload }) {
//     //   console.log(payload);
//     let api = await axios_interceptor
//         .post(url, payload)
//         .then((result) => {
//             return result.data;
//         })
//         .catch((err) => {
//              if (err?.response?.data?.msg || err?.response?.data?.message) {
//                 throw new Error(err?.response?.data?.msg || err?.response?.data?.message);
//             } else {
//                 throw new Error(err.message);
//             }
//         });
//     // console.log(api);

//     return api;
// }
