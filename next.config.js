/** @type {import('next').NextConfig} */
const nextConfig = {
    basePath: '/books',
    output: 'standalone',
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'res.cloudinary.com',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'ui-avatars.com',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'cloud.appwrite.io',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'api.ipify.org',
                pathname: '/**',
            },
        ],
    },
    domains: [
        {
            domain: 'ip-api.com',
            http: true,
        },
        {
            domain: 'cloud.appwrite.io',
            http: true,
        },
        {
            domain: 'restcountries.com',
            http: true,
        },
    ],
    env: {
        NEXTAUTH_SECRET: '3b8f7c2d4f2b8f7c2d4f2b8f7c2d4f2b8f7c2d4f2b8f7c2d4f2b8f7c2d4f2b8f',
        NEXT_PUBLIC_BASE_PATH: '/books',
        // for production

        // bryxo id envs
        BRYXO_ID: process.env.PRODUCTION === 'true' ? process.env.IDENTITY_PRODUCTION_HOST : process.env.IDENTITY_LOCAL_HOST,
        BRYXOID_BACKEND: process.env.PRODUCTION === 'true' ? process.env.IDENTITY_BACKEND_PRODUCTION_HOST : process.env.IDENTITY_BACKEND_LOCAL_HOST,

        Host: process.env.PRODUCTION === 'true' ? process.env.PRODUCTION_HOST : process.env.LOCAL_HOST,
        BACKEND_URL: process.env.PRODUCTION === 'true' ? process.env.PRODUCTION_BACKEND_URL : process.env.LOCAL_BACKEND_URL,

        // fallback
        HOST2_DOMAIN: process.env.PRODUCTION === 'true' ? process.env.PRODUCTION_HOST2_DOMAIN : process.env.LOCAL_HOST,
        Host2: process.env.PRODUCTION === 'true' ? process.env.PRODUCTION_Host2 : process.env.LOCAL_HOST,

        // nexus
        NEXUS_BACKEND_URL: process.env.PRODUCTION === 'true' ? process.env.NEXUS_BACKEND_PRODUCTION_HOST : process.env.NEXUS_BACKEND_LOCAL_HOST,

        // bryxo updates
        BRYXO_UPDATES_BACKEND_URL: process.env.UPDATES_BACKEND_PRODUCTION_HOST,

        //  bryxo pay
        ADFIN_CLIENT_ID: process.env.CLIENT_ID,
        ADFIN_CLIENT_SECRET: process.env.CLIENT_SECRET,
        NEXT_PUBLIC_PAY_BACKEND_URL: process.env.PRODUCTION === 'true' ? process.env.BACKEND_PAY_PRODUCTION_HOST : process.env.BACKEND_PAY_LOCAL_HOST,
        PAY_CLIENT_ID: process.env.CLIENT_ID,
        PAY_REDIRECT_URI: process.env.ADFIN_REDIRECT_URI,

        CONSOLE_BACKEND_URL: 'https://api.bryxo.one',
        // CONSOLE_BACKEND_URL: 'http://localhost:8016',
        BRYXO_HOME_URL: 'https://bryxo.com',

        COMPANY_HOUSE_FIRST_KEY: 'U2FsdGVkX1/Ka7rOqaScpseIcpKz41GEQ1LUTBPow6Ivj2rpanT1t1awZnWnDrH2l0h+7F+H9Yudi/mXwmbNEA==',
        SECRET_KEY:
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJyb2xlIjogImFub24iLAogICJpc3MiOiAic3VwYWJhc2UiLAogICJpYXQiOiAxNzEyMjU3MjAwLAogICJleHAiOiAxODcwMDIzNjAwCn0.vbDrFF8Pr4-o1Hp-2F442uQVcfaEVCPQKeyvSa4t02w',

        // hmrc
        HMRC_CLIENT_ID: 'sNeG0UBVpBf82tuAwWiIJ1txl1kD',
        HMRC_SECRET_KEY: 'd5514bc4-a0f5-4aaa-8df5-ccad63091531',

        // UNLEASH TOKENS FRONTEND ----
        NEXT_PUBLIC_UNLEASH_FRONTEND_API_URL: 'https://features.bryxo.io/api/frontend/',
        NEXT_PUBLIC_UNLEASH_FRONTEND_API_TOKEN: 'default:development.6dbb5a85a726967eddf7314381ed6a366bc7cd2e6fb574964aabfe4f',

        // UNLEASH TOKENS SERVER SIDE ----
        UNLEASH_SERVER_API_URL: 'https://features.bryxo.io/api/',
        UNLEASH_SERVER_API_TOKEN: 'default:development.1f9911bb33f11a50e14e7f19af12f6909c62d071f0dc17c57e85f05f',

        // Sign Variables
        NEXT_PUBLIC_SIGN_BACKEND_URL: 'https://api.bryxo.one/sign',
        // NEXT_PUBLIC_SIGN_BACKEND_URL: 'http://localhost:8002/sign',


      //rOLE bASE aCCESS

      IDENTITY_BASE_HOST:process.env.IDENTITY_ROUTE,

      MEMBERS_BASE_HOST:process.env.Members_Route

    },
    // reactStrictMode: true,
    swcMinify: true,
    eslint: {
        ignoreDuringBuilds: true,
    },
};

module.exports = nextConfig;
