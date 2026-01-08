import axios from "axios"

export const GetClientsFromConsole = async ({ org_id }) => {
    try {
        const companies = await axios.get(`http://localhost:8016/console/contacts/v1/contacts`,
        // const companies = await axios.get(`https://api.bryxo.one/console/contacts/v1/contacts`,
            {
                params: {
                    is_sign: true,
                    contact_type: "Client",
                    org_id,
                }
            }
        )
        return companies?.data?.payload
    } catch (error) {
        return []
    }
}