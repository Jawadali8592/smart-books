"use server";

import axios from "axios";
import CryptoJS from "crypto-js";

function decryptData(encryptedData, passphrase) {
  const bytes = CryptoJS.AES.decrypt(encryptedData, passphrase);
  return bytes.toString(CryptoJS.enc.Utf8);
}

async function getcompany_officers(c_id) {
  try {
    let url = `https://api.companieshouse.gov.uk/company/${c_id}/officers`;
    // let key = "gOZBT3V_ToLNevYJYYssz30TPn1c2-5XJ-VflJZu";
    const key = decryptData(
      process.env.COMPANY_HOUSE_FIRST_KEY,
      process.env.SECRET_KEY
    );

    let officers = await axios
      .get(url, {
        headers: {
          // Authorization: `Bearer ${Buffer.from(key).toString("base64")}`, // btoa for base64 encoding
          Authorization: `Basic ${Buffer.from(key).toString("base64")}`, // btoa for base64 encoding
          "Content-Type": "text/json",
        },
      })
      .then((result) => {
        return result?.data?.items;
      })
      .catch((err) => {
        return 404;
      });
    return officers;
  } catch (error) {
    return 404;
  }
}
export default getcompany_officers;
