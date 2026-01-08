import Link from "next/link";
import { lessthan, plus, threedots } from "./role-base-svgs/RoleBaseSvgs";

export default function Header({orgId,roleName}) {
    return (
        <div>

<Link href={`/${orgId}/access-managment/roles`} className="text-[14px] font-semibold text-primary flex gap-2 items-center mt-4">{lessthan}Back to Roles</Link>

            <div className="mt-6 rounded-md bg-white p-3 shadow-sm dark:bg-dark md:p-6 lg:p-6">
                <div className="flex flex-wrap  items-center justify-center gap-4 md:flex-nowrap lg:justify-between">
                    <div className="flex items-center gap-2">
                        <div>
                        <h3 className="text-[14px] font-semibold bg-[#F8F8F8] w-fit p-1 rounded-[6px]">Role: {roleName.charAt(0).toUpperCase() + roleName.slice(1)}</h3>
                            <h2 className="text-[12px]  font-semibold mt-3">
                            Scope <span className="text-[#888EA8]">Organization</span>
                            </h2>
                            <h4 className="text-[12px] mt-2">Can manage all the aspects of the organization: everything from members, billing and other organization-wide settings.</h4>
                        </div>
                    </div>
                    {/* <div className="flex items-center gap-4">
                        <div className="btn btn-primary flex cursor-pointer gap-2">
                       {plus}
                            Assign role
                        </div>
                        {threedots}
                    </div> */}
                </div>
            </div>
        </div>
    );
}
