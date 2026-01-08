import GetAxios from "@/signutils/utils/axios/GetAxios"

export const GetCompanyDataFromCompanyHouse = async ({ name }) => {
    try {
        const company = await GetAxios({ endpoint: "/get-company", params: { name } })
        return company
    } catch (error) {
        return {}
    }
}