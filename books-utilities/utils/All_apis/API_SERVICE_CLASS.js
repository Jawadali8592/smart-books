import { ErrorParserFn } from '../helper_functions/errors/errorParser';
import axios_interceptor from '../interceptor/axios_intercepter';

export class GetClassApiService {
    constructor({ method, url, query, headers }) {
        this.method = method.toLowerCase() || 'get';
        this.url = url || '';
        this.query = query || {};
        this.headers = { ...headers } || {};
    }

    async request() {
        try {
            const response = await axios_interceptor({
                method: this.method,
                url: this.url,
                params: this.query, 
                headers: this.headers,
            });

            return response.data;
        } catch (err) {
            ErrorParserFn(err);
        }
    }
}

export class PostClassApiService {
    constructor({ method, url, payload, headers }) {
        this.method = method.toLowerCase() || 'post';
        this.url = url || '';
        this.payload = payload || {};
        this.headers = { ...headers } || {};
    }

    async request() {
        try {
            const response = await axios_interceptor({
                method: this.method,
                url: this.url,
                data: this.payload, // `data` is used for POST/PUT
                headers: this.headers,
            });

            return response.data;
        } catch (err) {
            ErrorParserFn(err);
        }
    }
}
