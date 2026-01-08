import { GetClassApiService } from '../API_SERVICE_CLASS';

export async function delete_api_template(url, q, others = {}) {
    const headers = others?.headers || {};
    const apiService = new GetClassApiService({ method: 'DELETE', url, query: q, headers });
    let api = await apiService.request();
    return api;
}
