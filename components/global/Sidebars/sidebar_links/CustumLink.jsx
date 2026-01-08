import Link from 'next/link';
import React from 'react'
import { My_Link } from '../../../../books-utilities/components/global/Link_component/My_Link';

export default function CustumLink({
  dropdown,
  dropdownMenu,
  href,
  icon,
  text,
  msg,
  notif,
  isOpen,
  onClick,
  index,
}) {
  return (
    <div key={index} className="relative group mr-[10px]">
      <div
        key={index}
        // href={href}
        onClick={onClick}
        
        className="cursor-pointer rounded-[8px] px-[12px] py-[8px] text-[#837E86] hover:text-[#2D2D63] hover:font-[700] text-[16px] font-[400] flex justify-between items-center hover:bg-gray"
      >
        <span key={index} className="flex items-center gap-[12px]">
          <span key={index}>{icon}</span>
          <span key={index}>{text ? text : "Click me"}</span>
        </span>
        {msg && (
          <span
            key={index}
            className="px-[6px] text-[12px] font-[400] text-[#908B93] rounded-[8px] bg-[#F8F7F9]"
          >
            {msg}
          </span>
        )}
        {notif && (
          <span
            key={index}
            className="px-[6px] text-[12px] font-[400] text-[#2D2D63] rounded-[8px] bg-pink"
          >
            {notif}
          </span>
        )}
      </div>
      {dropdown && !isOpen && (
        <div
          key={index}
          className="z-[999] absolute top-0 -right-[270px] bg-[#F6F6F6] shadow-dropdown w-full group-hover:h-auto h-[0px] duration-200 transition-all ease-in-out overflow-hidden text-black text-[12px] font-[400]"
        >
          <div key={index} className=" p-[15px] flex flex-col gap-[20px]">
            {dropdownMenu.map((val, index) => {
              return (
                <>
                  <My_Link
                    className="cursor-pointer"
                    key={index + "dropdown"}
                    href={val?.href}
                    text={val?.text}
                  />
                </>
              );
            })}
          </div>
        </div>
      )}
      {dropdown && (
        <div
          key={index}
          className={`transition-all ease-in-out duration-300 ${
            isOpen ? "max-h-[700px] mt-[10px]" : "max-h-[0px]"
          } overflow-hidden flex ml-[48px] border-l-[2px] justify-start flex-col items-start gap-[21px] border-[rgba(28,29,34,0.10)]`}
        >
          {dropdownMenu.map((val, index) => {
            return (
              <>
                <span className="w-[14px] h-[2px] bg-[rgba(28,29,34,0.10)]" />
                <My_Link
                  className="text-[12px] text-[#252525] font-[400] flex py-[5px] items-center gap-[22px]"
                  key={index + "dropdown2"}
                  href={val?.href}
                  text={val?.text}
                />
              </>
            );
          })}
        </div>
      )}
    </div>
  );
}

// const CustumLink = ({
//     dropdown,
//     dropdownMenu,
//     href,
//     icon,
//     text,
//     msg,
//     notif,
//     isOpen,
//     onClick,
//     index,
//   }) => {
//     return (
//       <div key={index} className="relative group mr-[10px]">
//         <Link
//           key={index}
//           href={href}
//           onClick={onClick}
//           className="rounded-[8px] px-[12px] py-[8px] text-[#837E86] hover:text-[#2D2D63] hover:font-[700] text-[16px] font-[400] flex justify-between items-center hover:bg-gray"
//         >
//           <span key={index} className="flex items-center gap-[12px]">
//             <span key={index}>{icon}</span>
//             <span key={index}>{text ? text : "Click me"}</span>
//           </span>
//           {msg && (
//             <span
//               key={index}
//               className="px-[6px] text-[12px] font-[400] text-[#908B93] rounded-[8px] bg-[#F8F7F9]"
//             >
//               {msg}
//             </span>
//           )}
//           {notif && (
//             <span
//               key={index}
//               className="px-[6px] text-[12px] font-[400] text-[#2D2D63] rounded-[8px] bg-pink"
//             >
//               {notif}
//             </span>
//           )}
//         </Link>
//         {dropdown && !isOpen && (
//           <div
//             key={index}
//             className="z-[999] absolute top-0 -right-[270px] bg-[#F6F6F6] shadow-dropdown w-full group-hover:h-auto h-[0px] duration-200 transition-all ease-in-out overflow-hidden text-black text-[12px] font-[400]"
//           >
//             <div key={index} className=" p-[15px] flex flex-col gap-[20px]">
//               {dropdownMenu.map((val, index) => {
//                 return (
//                   <>
//                     {/* <My_Link
//                       className="cursor-pointer"
//                       key={index + "dropdown"}
//                       href={val?.href}
//                       text={val?.text}
//                     /> */}
//                   </>
//                 );
//               })}
//             </div>
//           </div>
//         )}
//         {dropdown && (
//           <div
//             key={index}
//             className={`transition-all ease-in-out duration-300 ${
//               isOpen ? "max-h-[700px] mt-[10px]" : "max-h-[0px]"
//             } overflow-hidden flex ml-[48px] border-l-[2px] justify-start flex-col items-start gap-[21px] border-[rgba(28,29,34,0.10)]`}
//           >
//             {dropdownMenu.map((val, index) => {
//               // <Link
//               //   key={index}
//               //   href={val?.href}
//               //   className="text-[12px] text-[#252525] font-[400] flex py-[5px] items-center gap-[22px]"
//               // >
//               //   {/* <span className="w-[14px] h-[2px] bg-[rgba(28,29,34,0.10)]" /> */}
//               //   <span>{val?.text}</span>
//               // </Link>
//               return (
//                 <>
//                   {/* <span className="w-[14px] h-[2px] bg-[rgba(28,29,34,0.10)]" /> */}
//                   {/* <My_Link
//                     className="text-[12px] text-[#252525] font-[400] flex py-[5px] items-center gap-[22px]"
//                     key={index + "dropdown2"}
//                     href={val?.href}
//                     text={val?.text}
//                   /> */}
//                 </>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     );
//   };
