'use client';
import { useEffect, useState } from 'react';
import AddNewRoleModal from './AddNewRoleModal';
import { useSelector } from 'react-redux';

export default function MaintineNavbar({ org_id, user_id }) {
    const [modal1, setModal1] = useState(false);
    const currentRole = useSelector((state) => state.rbac.role);
    var isOwner = currentRole === 'owner';

    useEffect(() => {
        if (modal1) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'visible';
        }
    }, [modal1]);

    return (
        <div>
            <AddNewRoleModal modal1={modal1} setModal1={setModal1} user_id={user_id} org_id={org_id} />
            <div className="mt-6 rounded-md bg-white p-3 shadow-sm dark:bg-black md:p-6 lg:p-6">
                <div className="flex flex-wrap  items-center justify-center gap-4 md:flex-nowrap lg:justify-between">
                    <div className="flex items-center gap-2">
                        <div>
                            <h3 className="text-[18px] font-bold dark:text-dark-light">Roles</h3>
                            <h2 className="mt-1 text-[14px] text-[#888EA8]">
                                Roles include permissions that determine what a user can do. Citadel uses roles to give users access to resources for specific actions. 
                            </h2>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        {isOwner && (
                            <div className="btn btn-primary flex cursor-pointer gap-2" onClick={() => setModal1(true)}>
                                <svg height="20" width="21" fill="none" viewBox="0 0 21 20" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M15.3267 10H10.3267M10.3267 10H5.32666M10.3267 10V5M10.3267 10V15" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.9375" />
                                </svg>
                                Create role
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
