import Image from "next/image";
import Link from "next/link";
import React from "react";
import MainSearchBar from "./MainSearchBar";
import CompanyDetail from "./CompanyDetail";
import { BryxoWowl, navbarKing } from "../../../books-utilities/components/global/SVGS/AllSvgs";
import UpgradeToPro from "./UpgradeToPro";
import UserGifts from "./UserGifts";
import UserProfileDropDown from "./UserProfileDropDown";
import PlusMoreOptions from "./PlusMoreOptions";
import Notifications from "./Notifications";
import UserAnotherdetail from "./UserAnotherdetail";
import RecentActivities from "../RecentActivities";

export default async function NavBar() {
  return (
    <div className="xl:block hidden sticky top-0 z-[20] bg-[#FFF] border-b-[1px] border-[#E7E9EA] w-full">
      <div className="pr-[0px] xl:pr-[50px]">
        <div className="max-width py-[10px] pr-[30px] px-[20px]">
          <div className="flex gap-[20px] items-center">
            <div className="min-w-[270px] pr-[11px] flex justify-between items-center">
              <Link href={"/"}>
                <Image
                  src={"/books/images/smartbooks.svg"}
                  alt="smartbooks"
                  width={145}
                  height={27}
                  priority={true}
                  className="flex-shrink-0 inline-flex h-auto w-auto"
                />
              </Link>
              <RecentActivities />
            </div>
            <div className="flex justify-between items-center gap-[20px] w-full">
              <div className="flex items-center gap-[15px]">
                <MainSearchBar />
                {/* <CompanyDetail /> */}
                <UpgradeToPro />
              </div>
              <div className="flex items-center gap-[20px] 2xl:gap-[28px]">
                <PlusMoreOptions />
                <UserAnotherdetail />
                <Notifications />
                {/* <UserGifts /> */}
                <UserProfileDropDown top={"top-[50px]"} />

                {/* </UserProfileDropDown> */}
                <div className="ml-[0px] 2xl:ml-[12px]">
                  <span>{BryxoWowl}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
