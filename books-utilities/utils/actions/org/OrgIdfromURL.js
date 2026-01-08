import getpath from '../get_path';



function isUUID(str) {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidRegex.test(str);
}
export const getOrgIdfromURL = async () => {
    let url = await getpath();
    let c_id = url?.split('/')[1];

     if(isUUID(c_id)){
        return c_id
     }

    return null
};
