import {  PostClassApiService } from '../API_SERVICE_CLASS';

export async function put_api_template_fn({ url, payload , headers = {}}) {
    const apiService = new PostClassApiService({ method: 'PUT', url, payload , headers});
    let api = await apiService.request();
    return api;
}
