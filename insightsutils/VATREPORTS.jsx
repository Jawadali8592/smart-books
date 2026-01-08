import React from 'react';

export default function VATREPORTS() {
  const vatData = [
    { label: "Box 1", value: "£0.00" },
    { label: "VAT due on Sales", value: "£0.00" },
    { label: "VAT due under Reverse Charge", value: "£0.00" },
    { label: "VAT due on Import", value: "£0.00" },
    { label: "Box 2 - VAT due from you (but not paid) on acquisitions of goods made in Northern Ireland from EU Member States", value: "£0.00" },
    { label: "Box 3 - Total VAT due", value: "£0.00" },
    { label: "Box 4", value: "£0.00" },
    { label: "VAT charged on Purchases", value: "£0.00" },
    { label: "VAT due under Reverse Charge", value: "£0.00" },
    { label: "VAT due from you (but not paid) on acquisitions from other EU countries", value: "£0.00" },
    { label: "Import VAT", value: "£0.00" },
    { label: "Box 5 - VAT payable or reclaimable", value: "£0.00" },
    { label: "Box 6", value: "£0.00" },
    { label: "Total value of Sales", value: "£0.00" },
    { label: "Reverse Charge transactions", value: "£0.00" },
    { label: "Box 7", value: "£0.00" },
    { label: "Total value of Purchases", value: "£0.00" },
    { label: "Reverse Charge transactions", value: "£0.00" },
    { label: "Acquisition transactions", value: "£0.00" },
    { label: "Import transactions", value: "£0.00" },
    { label: "Box 8 - Total value of dispatches of goods and related costs (excluding VAT) from Northern Ireland to EU Member States", value: "£0.00" },
    { label: "Box 9 - Total value of acquisitions of goods and related costs (excluding VAT) made in Northern Ireland from EU Member States", value: "£0.00" }
  ];

  return (
    <div>
      <div className="bg-white shadow-signshadow max-w-full">
      

        <div className="divide-y divide-gray-200 mt-10">
          {vatData.map((item, index) => (
          <div>
              <div
              key={index}
              className={`flex justify-between items-center py-4 px-6  ${
                item.label.includes("Box")
                  ? "bg-[#E0E6ED] font-semibold text-[18px] border-b hover:text-black border-black border-opacity-[0.1]" // Style for "Box" items
                  : "hover:text-primary"
              }`}
            >
              <span className="font-semibold text-[18px] mt-4">{item.label}</span>
              
              <span className="text-[18px] font-semibold mt-4">{item.value}</span>
            </div>
            
          </div>
          ))}
        </div>
      </div>
    </div>
  );
}
