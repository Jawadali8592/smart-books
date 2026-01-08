

const getOrgIdCookie = () => {
    let name = 'org_id';
    try {
        let org_id = window.location.pathname.split('/')[2];
        return org_id;
    } catch (error) {
        return null;
    }
};

export { getOrgIdCookie };
