// import axios from 'axios';

// import { getcookiesClientSidefn } from './getcookiesClientSide';

// const axios_interceptor_CSR = axios.create();

// axios_interceptor_CSR.interceptors.request.use(
//     async (config) => {
//         let user_id;
//         let org_id;
//         let clientSideCookies = getcookiesClientSidefn();
//         if (clientSideCookies) {
//             user_id = clientSideCookies?.user_id;
//             org_id = clientSideCookies?.org_id;
//         }

//         if (user_id && org_id) {
//             if (config.method === 'post' || config.method === 'put') {
//                 if (config.data instanceof FormData) {
//                     // Append user_id and org_id to FormData
//                     config.data.append('user_id', user_id);
//                     config.data.append('org_id', org_id);
//                 } else {
//                     // For other types of POST data
//                     config.data = { ...config.data, user_id, org_id };
//                 }
//             } else if (config.method === 'get') {
//                 config.params = { ...config.params, user_id, org_id };
//             } else if (config.method === 'delete') {
//                 config.params = { ...config.params, user_id, org_id };
//             }
//         }

//         return config;
//     },
//     (error) => {
//         return Promise.reject(error);
//     }
// );

// export default axios_interceptor_CSR;
