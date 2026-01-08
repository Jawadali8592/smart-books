import axios from "axios";


async function get_exchange_rate_fn(base_currency , currencies) {
    const apiUrl = `${process.env.BACKEND_URL}/global/exchange_rate?base_currency=${base_currency}&currencies=${currencies}`;

  try {
    // Fetch data from the API using axios
    const response = await axios.get(apiUrl);

    // Check if the response is successful
    if (response.data.success) {
      return response.data.message[currencies.toLowerCase()];
    } else {
      throw new Error(response.data.message || 'Exchange rate data not available');
    }
  } catch (error) {
    console.error('Error fetching exchange rate:', error);
    return null; // Return null if there's an error
  }
}

export default get_exchange_rate_fn;