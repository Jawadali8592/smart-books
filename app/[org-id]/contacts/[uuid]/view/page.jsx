import axios from 'axios';
import Resource_not_found from '@/books-utilities/components/global/msg_components/Resource_not_found';
import { get_contact_api_path } from '@/books-utilities/utils/paths/Backend_paths';
import ViewAddresess from '@/contacts-utils/Clients/contactsview-utils/ViewAddresess';
import CreateClientForm from '@/contacts-utils/Clients/CreateClientForm';
import Associstions from '@/contacts-utils/Clients/tabs/Associstions';
import ContactDocuments from '@/contacts-utils/Clients/tabs/ContactDocuments';
import CustomerFeilds from '@/contacts-utils/Clients/tabs/CustomerFeilds';
import ContactPaymentTab from '@/contacts-utils/Clients/tabs/paymentTab/ContactPaymentTab';
import { get_api_template } from '@/books-utilities/utils/All_apis/get_apis/get_api_template_file';

async function getSingleContact(customerId, orgId) {
    try {
        let data = await get_api_template(`${process.env.BACKEND_URL}${get_contact_api_path}/${customerId ? customerId : ''}`, {
            contact_id: customerId,
        });

        return data?.payload?.contact;
    } catch (error) {
        console.log(error.message);
    }
}

export default async function page({ searchParams, params }) {
    var orgId = params['org-id'];
    var module = searchParams?.module;
    var page = searchParams?.page;
    var customerId = params?.uuid;
    const SingleCustomer = await getSingleContact(customerId, orgId);

    if (!SingleCustomer) {
        return <Resource_not_found />;
    }

    function renderContactComponents() {
        switch (module) {
            case 'basic':
                return <CreateClientForm customerPayload={SingleCustomer} org_id={orgId} />;
                break;

            case 'payment':
                return <ContactPaymentTab customerPayload={SingleCustomer} />;
                break;
            case 'addresses':
                return <ViewAddresess customerPayload={SingleCustomer} />;

                break;
            // case 'associations':
            //     return <Associstions />;

            //     break;
            // case 'accounting':
            //     return (
            //         <div className=" flex h-[600px] flex-col justify-between">
            //             <h2 className="mt-40 flex items-center justify-center text-[#837E86]">
            //                 You've not created any Reporting Tags. Start creating reporting tags by going to More Settings  Reporting Tags
            //             </h2>

            //             <div className={`flex  items-end justify-between`}>
            //                 <button type="button" className="btn btn-outline-primary">
            //                     Close
            //                 </button>
            //                 <button type="button" className="btn btn-primary">
            //                     Continue
            //                 </button>
            //             </div>
            //         </div>
            //     );
            //     break;
            case 'documents':
                return <ContactDocuments customer_id={customerId} page={page} />;
            //     break;
            // case 'notes':
            //     return (
            //         <div>
            //             <h3>Internal Notes</h3>

            //             <h4 className="mt--6 text-gray-400">
            //                 Remarks <span classname="!text-gray-100">(for internal use)</span>
            //             </h4>

            //             <textarea placeholder="Write your message here..." className="mt-4 min-h-[300px] w-full border p-2 focus:outline-none" />

            //             <div className="mt-2 flex justify-end">
            //                 <button className="btn btn-primary "> Save</button>
            //             </div>
            //         </div>
            //     );
            //     break;
            // case 'properties':
            //     break;
            // case 'feilds':
            //     return <CustomerFeilds />;
                break;
        }
    }

    return <>{renderContactComponents()}</>;
}
