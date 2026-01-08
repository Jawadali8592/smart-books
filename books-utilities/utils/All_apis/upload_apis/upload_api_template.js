import { PostClassApiService } from '../API_SERVICE_CLASS';

export async function upload_api_template_fn({ url, payload, method = 'POST', headers = {} }) {
    const apiService = new PostClassApiService({ method, url, payload, headers });
    let api = await apiService.request();
    return api;
}
