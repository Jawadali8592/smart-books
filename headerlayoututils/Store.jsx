import Dropdown2 from '@/components/dropdown2'
import { PlusIconSvg, ShopSvg, ShopSvgwhite } from '@/components/GlobalSvg';
import React from 'react'
import { hand, market, solutions } from './SVG';

export default function Store() {

    const marketplaceItems = [
        {
          id: 1,
          icon: hand, // Replace with actual SVG icons
          title: 'App Marketplace',
          description: 'Find apps to integrate with HubSpot',
        },
        {
          id: 2,
          icon:market,
          title: 'Template Marketplace',
          description: 'Find website themes and modules',
        },
        {
          id: 3,
          icon: solutions,
          title: 'Solutions Directory',
          description: 'Find your perfect service provider match',
        },
      ];
    
      const manageItems = [
        { id: 1, label: 'Connected apps' },
        { id: 2, label: 'Marketplace downloads' },
      ];

  return (
  <Dropdown2
  button={
    <button  className="hidden rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:hover:bg-dark/60 sm:block">
                            <div className="cursor-pointer dark:hidden"> {ShopSvg}</div>
                            <div className="hidden cursor-pointer dark:block">{ShopSvgwhite}</div>
                        </button>
}


  >


      

 
        <div className="absolute right-0 mt-2 w-[350px] rounded-md bg-white shadow-lg ">
          <h3 className="text-lg font-semibold mb-3 p-2 mt-2 px-4">Marketplaces</h3>
          <div className='bg-[#E0E6ED] h-[1px] w-full'></div>
          <ul className="space-y-3">
            {marketplaceItems.map((item) => (
             <div>
                 <li key={item.id} className="flex items-start space-x-3 p-2 px-5">
                <span className="text-2xl">{item.icon}</span> {/* Icon placeholder */}
                <div>
                  <div className="font-semibold text-[14px]">{item.title}</div>
                  <div className="text-[#888EA8] text-[12px]">{item.description}</div>
                </div>
              </li>
              <div className='bg-[#E0E6ED] h-[1px] w-full mt-2'></div>

             </div>
            ))}
          </ul>
      
          <div className='p-3 px-6'>
            <h4 className="font-bold text-[14px] ">Manage</h4>
            <ul className="space-y-1 mt-1">
              {manageItems.map((item) => (
                <li key={item.id} className="text-[12px] font-bold text-[#888EA8]  ">
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
     


  </Dropdown2>
  )
}
