

const getIdentityRedirectUrl = (url) => {
    const booksUrl = process.env.PRODUCTION === 'true' ? process.env.PRODUCTION_HOST : process.env.LOCAL_HOST;
    const realUrl = url || booksUrl;

    const redirectUrl = `${process.env.BRYXO_ID}/sign-in?redirectpage=${realUrl}`;
    return redirectUrl;
};

export { getIdentityRedirectUrl };
