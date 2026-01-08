import getCurrencySymbol from '@/books-utilities/utils/actions/get_currency_symbol';
import { convert_date } from '@/books-utilities/utils/helper_functions/date_helper_functions';

function Invoice_email_template_for_customer(data) {
    let { tanentdata, invoice, customer_data, orgdata } = data;

    let template = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
  <html dir="ltr" lang="en">
    <head>
      <link
        rel="preload"
        as="image"
        href="https://react-email-demo-2jmpohtxd-resend.vercel.app/static/apple-logo.png"
      />
      <link
        rel="preload"
        as="image"
        href="https://react-email-demo-2jmpohtxd-resend.vercel.app/static/apple-hbo-max-icon.jpeg"
      />
      <link
        rel="preload"
        as="image"
        href="https://react-email-demo-2jmpohtxd-resend.vercel.app/static/apple-card-icon.png"
      />
      <link
        rel="preload"
        as="image"
        href="https://react-email-demo-2jmpohtxd-resend.vercel.app/static/apple-wallet.png"
      />
      <meta content="text/html; charset=UTF-8" http-equiv="Content-Type" />
      <meta name="x-apple-disable-message-reformatting" />
      <!--$-->
    </head>
    <div
      style="
        display: none;
        overflow: hidden;
        line-height: 1px;
        opacity: 0;
        max-height: 0;
        max-width: 0;
      "
    >
      Apple Receipt
      <div>
         ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿ ‌​‍‎‏﻿
      </div>
    </div>
    <body
      style="
        font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
        background-color: #ffffff;
      "
    >
      <table
        align="center"
        width="100%"
        border="0"
        cellpadding="0"
        cellspacing="0"
        role="presentation"
        style="
          max-width: 100%;
          margin: 0 auto;
          padding: 20px 10px 48px;
          width: 660px;
        "
      >
        <tbody>
          <tr style="width: 100%">
            <td>
              <table
                align="center"
                width="100%"
                border="0"
                cellpadding="0"
                cellspacing="0"
                role="presentation"
              >
                <tbody>
                  <tr>
                    <td>
                      <table
                        align="center"
                        width="100%"
                        border="0"
                        cellpadding="0"
                        cellspacing="0"
                        role="presentation"
                      >
                        <tbody style="width: 100%">
                          <tr style="width: 100%">
                            <td data-id="__react-email-column">
                              <img
                                alt="Org Logo"
                                height="42"
                                src="https://cloud.appwrite.io/v1/avatars/initials?name=${orgdata?.name || ''}&background=2D2D63"
                                style="
                                  display: block;
                                  outline: none;
                                  border: none;
                                  text-decoration: none;
                                  border-radius: 50%;
                                "
                                width="42"
                              />
                            </td>
                            <td
                              align="right"
                              data-id="__react-email-column"
                              style="display: table-cell"
                            >
                              <p
                                style="
                                  font-size: 32px;
                                  line-height: 24px;
                                  margin: 16px 0;
                                  font-weight: 300;
                                  color: #888888;
                                "
                              >
                                ${invoice?.inv_ID || ''}
                              </p>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
              <table
                align="center"
                width="100%"
                border="0"
                cellpadding="0"
                cellspacing="0"
                role="presentation"
              >
                <tbody>
                  <tr>
                    <td>
                      <p
                        style="
                          font-size: 14px;
                          line-height: 24px;
                          margin: 36px 0 5px 0;
                          text-align: left;
                          font-weight: 500;
                          color: #111111;
                        "
                      >
                        Dear ${customer_data?.name || ''},
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <p
                        style="
                          font-size: 12px;
                          line-height: 24px;
                          margin: 0px 0 30px 0;
                          text-align: left;
                          font-weight: 500;
                          color: #454545;
                        "
                      >
                        Thank you for your business. Your invoice can be viewed,
                        printed and downloaded as PDF from the link below. You can
                        also choose to pay it online.
                      </p>
                    </td>
                  </tr>
                </tbody>
              </table>
              <table
                align="center"
                width="100%"
                border="0"
                cellpadding="0"
                cellspacing="0"
                role="presentation"
                style="
                  border-collapse: collapse;
                  border-spacing: 0px;
                  color: rgb(51, 51, 51);
                  background-color: rgb(250, 250, 250);
                  border-radius: 3px;
                  font-size: 12px;
                "
              >
                <tbody>
                  <tr>
                    <td>
                      <table
                        align="center"
                        width="100%"
                        border="0"
                        cellpadding="0"
                        cellspacing="0"
                        role="presentation"
                        style="height: 46px"
                      >
                        <tbody style="width: 100%">
                          <tr style="width: 100%">
                            <td colspan="2" data-id="__react-email-column">
                              <table
                                align="center"
                                width="100%"
                                border="0"
                                cellpadding="0"
                                cellspacing="0"
                                role="presentation"
                              >
                                <tbody>
                                  <tr>
                                    <td>
                                      <table
                                        align="center"
                                        width="100%"
                                        border="0"
                                        cellpadding="0"
                                        cellspacing="0"
                                        role="presentation"
                                      >
                                        <tbody style="width: 100%">
                                          <tr style="width: 100%">
                                            <td
                                              data-id="__react-email-column"
                                              style="
                                                padding-left: 20px;
                                                border-style: solid;
                                                border-color: white;
                                                border-width: 0px 1px 1px 0px;
                                                height: 44px;
                                              "
                                            >
                                              <p
                                                style="
                                                  font-size: 10px;
                                                  line-height: 1.4;
                                                  margin: 0;
                                                  padding: 0;
                                                  color: rgb(102, 102, 102);
                                                "
                                              >
                                                INVOICE ID
                                              </p>
                                              <a
                                                style="
                                                  color: #15c;
                                                  text-decoration-line: none;
                                                  font-size: 12px;
                                                  margin: 0;
                                                  padding: 0;
                                                  line-height: 1.4;
                                                  text-decoration: underline;
                                                "
                                                target="_blank"
                                                >${invoice?.inv_ID || ''}</a
                                              >
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table>
                                      <table
                                        align="center"
                                        width="100%"
                                        border="0"
                                        cellpadding="0"
                                        cellspacing="0"
                                        role="presentation"
                                      >
                                        <tbody style="width: 100%">
                                          <tr style="width: 100%">
                                            <td
                                              data-id="__react-email-column"
                                              style="
                                                padding-left: 20px;
                                                border-style: solid;
                                                border-color: white;
                                                border-width: 0px 1px 1px 0px;
                                                height: 44px;
                                              "
                                            >
                                              <p
                                                style="
                                                  font-size: 10px;
                                                  line-height: 1.4;
                                                  margin: 0;
                                                  padding: 0;
                                                  color: rgb(102, 102, 102);
                                                "
                                              >
                                                INVOICE DATE
                                              </p>
                                              <p
                                                style="
                                                  font-size: 12px;
                                                  line-height: 1.4;
                                                  margin: 0;
                                                  padding: 0;
                                                "
                                              >
                                                ${convert_date(invoice?.invoice_date) || ''}
                                              </p>
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table>
                                      <table
                                        align="center"
                                        width="100%"
                                        border="0"
                                        cellpadding="0"
                                        cellspacing="0"
                                        role="presentation"
                                      >
                                        <tbody style="width: 100%">
                                          <tr style="width: 100%">
                                            <td
                                              data-id="__react-email-column"
                                              style="
                                                padding-left: 20px;
                                                border-style: solid;
                                                border-color: white;
                                                border-width: 0px 1px 1px 0px;
                                                height: 44px;
                                              "
                                            >
                                              <p
                                                style="
                                                  font-size: 10px;
                                                  line-height: 1.4;
                                                  margin: 0;
                                                  padding: 0;
                                                  color: rgb(102, 102, 102);
                                                "
                                              >
                                                ORDER ID
                                              </p>
                                              <a
                                                style="
                                                  color: #15c;
                                                  text-decoration-line: none;
                                                  font-size: 12px;
                                                  margin: 0;
                                                  padding: 0;
                                                  line-height: 1.4;
                                                  text-decoration: underline;
                                                "
                                                target="_blank"
                                                >${invoice?.customer_ref || ''}</a
                                              >
                                            </td>
                                            <td
                                              data-id="__react-email-column"
                                              style="
                                                padding-left: 20px;
                                                border-style: solid;
                                                border-color: white;
                                                border-width: 0px 1px 1px 0px;
                                                height: 44px;
                                              "
                                            >
                                              <p
                                                style="
                                                  font-size: 10px;
                                                  line-height: 1.4;
                                                  margin: 0;
                                                  padding: 0;
                                                  color: rgb(102, 102, 102);
                                                "
                                              >
                                                DUE DATE.
                                              </p>
                                              <p
                                                style="
                                                  font-size: 12px;
                                                  line-height: 1.4;
                                                  margin: 0;
                                                  padding: 0;
                                                "
                                              >
                                                ${convert_date(invoice?.due_date) || ''}
                                              </p>
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </td>
                            <td
                              colspan="2"
                              data-id="__react-email-column"
                              style="
                                padding-left: 20px;
                                border-style: solid;
                                border-color: white;
                                border-width: 0px 1px 1px 0px;
                                height: 44px;
                              "
                            >
                              <p
                                style="
                                  font-size: 10px;
                                  line-height: 1.4;
                                  margin: 0;
                                  padding: 0;
                                  color: rgb(102, 102, 102);
                                "
                              >
                                BILL TO
                              </p>
                              <p
                                style="
                                  font-size: 12px;
                                  line-height: 1.4;
                                  margin: 0;
                                  padding: 0;
                                "
                              >
                                ${customer_data?.name || ''}
                              </p>
                              <p
                                style="
                                  font-size: 12px;
                                  line-height: 1.4;
                                  margin: 0;
                                  padding: 0;
                                "
                              >
                                ${customer_data?.billing_address_1 || ''}
                              </p>
                              <p
                                style="
                                  font-size: 12px;
                                  line-height: 1.4;
                                  margin: 0;
                                  padding: 0;
                                "
                              >
                              ${customer_data?.billing_address_2 || ''}
                              </p>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
              <table
                align="center"
                width="100%"
                border="0"
                cellpadding="0"
                cellspacing="0"
                role="presentation"
                style="
                  border-collapse: collapse;
                  border-spacing: 0px;
                  color: rgb(51, 51, 51);
                  background-color: rgb(250, 250, 250);
                  border-radius: 3px;
                  font-size: 12px;
                  margin: 30px 0 15px 0;
                  height: 24px;
                "
              >
                <tbody>
                  <tr>
                    <td>
                      <p
                        style="
                          font-size: 14px;
                          line-height: 24px;
                          margin: 0;
                          background: #fafafa;
                          padding-left: 10px;
                          font-weight: 500;
                        "
                      >
                        AMOUNTS
                      </p>
                    </td>
                  </tr>
                </tbody>
              </table>
              <table
                align="center"
                width="100%"
                border="0"
                cellpadding="0"
                cellspacing="0"
                role="presentation"
              >
                <tbody>
                  <tr>
                    <td>
                      <table
                        align="center"
                        width="100%"
                        border="0"
                        cellpadding="0"
                        cellspacing="0"
                        role="presentation"
                      >
                        <tbody style="width: 100%">
                          <tr style="width: 100%">
                            <td
                              data-id="__react-email-column"
                              style="width: 64px"
                            >
                              <img
                                alt="Invoice Logo"
                                height="42"
                                src="https://cloud.appwrite.io/v1/avatars/initials?name=${invoice?.inv_ID || ''}&background=2D2D63"
                                style="
                                  display: block;
                                  outline: none;
                                  border: none;
                                  text-decoration: none;
                                  border-radius: 50%;
                                "
                                width="42"
                              />
                            </td>
                            <td
                              data-id="__react-email-column"
                              style="padding-left: 22px"
                            >
                              <p
                                style="
                                  font-size: 12px;
                                  line-height: 1.4;
                                  margin: 0;
                                  font-weight: 600;
                                  padding: 0;
                                "
                              >
                                ${invoice?.inv_ID || ''}
                              </p>
                            </td>
                            <td
                              align="right"
                              data-id="__react-email-column"
                              style="
                                display: table-cell;
                                padding: 0px 20px 0px 0px;
                                width: 100px;
                                vertical-align: top;
                              "
                            >
                              <p
                                style="
                                  font-size: 12px;
                                  line-height: 24px;
                                  margin: 0;
                                  font-weight: 600;
                                "
                              >
                                ${getCurrencySymbol(invoice?.customer_currency) || ''} ${invoice?.customer_invoice_amount || ''}
                              </p>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
              <hr
                style="
                  width: 100%;
                  border: none;
                  border-top: 1px solid #eaeaea;
                  margin: 30px 0 0 0;
                "
              />
              <table
                align="right"
                width="100%"
                border="0"
                cellpadding="0"
                cellspacing="0"
                role="presentation"
              >
                <tbody>
                  <tr>
                    <td>
                      <table
                        align="center"
                        width="100%"
                        border="0"
                        cellpadding="0"
                        cellspacing="0"
                        role="presentation"
                      >
                        <tbody style="width: 100%">
                          <tr style="width: 100%">
                            <td
                              align="right"
                              data-id="__react-email-column"
                              style="display: table-cell"
                            >
                              <p
                                style="
                                  font-size: 10px;
                                  line-height: 24px;
                                  margin: 0;
                                  color: rgb(102, 102, 102);
                                  font-weight: 600;
                                  padding: 0px 30px 0px 0px;
                                  text-align: right;
                                "
                              >
                                TOTAL
                              </p>
                            </td>
                            <td
                              data-id="__react-email-column"
                              style="
                                height: 48px;
                                border-left: 1px solid;
                                border-color: rgb(238, 238, 238);
                              "
                            ></td>
                            <td
                              data-id="__react-email-column"
                              style="display: table-cell; width: 90px"
                            >
                              <p
                                style="
                                  font-size: 16px;
                                  line-height: 24px;
                                  margin: 0px 20px 0px 0px;
                                  font-weight: 600;
                                  white-space: nowrap;
                                  text-align: right;
                                "
                              >
                              ${getCurrencySymbol(invoice?.customer_currency) || ''} ${invoice?.customer_invoice_amount || ''}
                              </p>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
              <hr
                style="
                  width: 100%;
                  border: none;
                  border-top: 1px solid #eaeaea;
                  margin: 0 0 75px 0;
                "
              />
  
              <table
                align="center"
                width="100%"
                border="0"
                cellpadding="0"
                cellspacing="0"
                role="presentation"
              >
                <tbody>
                  <tr>
                    <td>
                      <p
                        style="
                          font-size: 14px;
                          line-height: 24px;
                          margin: 36px 0 10px 0;
                          text-align: left;
                          font-weight: 500;
                          color: #111111;
                        "
                      >
                        Regards
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <p
                        style="
                          font-size: 12px;
                          line-height: 24px;
                          margin: 0px 0 5px 0;
                          text-align: left;
                          font-weight: 500;
                          color: #454545;
                        "
                      >
                        ${tanentdata?.user?.firstname || ''}
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <p
                        style="
                          font-size: 12px;
                          line-height: 24px;
                          margin: 0px 0 5px 0;
                          text-align: left;
                          font-weight: 500;
                          color: #454545;
                        "
                      >
                      ${orgdata?.name || ''}
                      </p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
      <!--/$-->
    </body>
  </html>
  `;

    return template;
}

export { Invoice_email_template_for_customer };
