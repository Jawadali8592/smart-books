



"use client";
import { settings } from "@/books-utilities/components/global/SVGS/AllSvgs";
import REPORTSCENTER from "./REPORTSCENTER";
import ALLREPORTS from "./ALLREPORTS";
import { useState } from "react";

export default function REPORTS({}) {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [favourites, setFavourites] = useState([]); // State to store favourite reports

    const handleCategoryClick = (categoryId: string) => {
        setSelectedCategory(categoryId);
        document.getElementById(categoryId)?.scrollIntoView({ behavior: "smooth" });
    };

    const handleToggleFavourite = (report) => {
        setFavourites((prevFavourites) => {
            const isFavourite = prevFavourites.some((fav) => fav.name === report.name);
            if (isFavourite) {
                return prevFavourites.filter((fav) => fav.name !== report.name);
            } else {
                return [...prevFavourites, report];
            }
        });
    };

    const catageory = [
        { name: "Business Overview", link: "#", id: "1" },
        // { name: "Sales", link: "#", id: "2" },
        // { name: "Receivables", link: "#", id: "3" },
        // { name: "Payment Received", link: "#", id: "4" },
        // { name: "Recurring Invoice", link: "#", id: "5" },
        // { name: "Payables", link: "#", id: "6" },
        { name: "Purchases & Expenses", link: "#", id: "7" },
        { name: "Tax", link: "#", id: "8" },
        // { name: "Banking", link: "#", id: "9" },
        { name: "Accountant", link: "#", id: "10" },
        // { name: "Currency", link: "#", id: "11" },
        // { name: "Activity", link: "#", id: "12" },
        // { name: "Automation", link: "#", id: "13" },
    ];

    return (
        <div className="p-6 w-full  mx-auto">
            <h4 className="text-[14px] font-semibold"><span className="text-primary">Insights</span> . Reports</h4>

            <div className="flex gap-6">
                {/* Sidebar */}
                <div className="max-w-[280px] h-fit w-full bg-white dark:bg-black shadow-signshadow mt-[16px] sticky top-20">
                    <div className="pt-[16px]">
                        {/* <div className='btn btn-primary max-w-[210px] mx-auto'>
                            <button>Scheduled Reports</button>
                        </div> */}

                        <div className="p-9">
                            <button className="text-primary bg-[#F3F4F6] dark:bg-dark dark:text-dark-light text-[14px] font-medium p-2 w-full">Favourites</button>

                            {/* Favourites Section */}
                            {favourites.length > 0 ? (
                                favourites.map((favourite, index) => (
                                    <div
                                        key={index}
                                        onClick={() => handleCategoryClick(favourite.id)}
                                        className="flex mt-4 text-[14px] font-semibold p-2 bg-[#F3F4F6]  cursor-pointer"
                                    >
                                        <h3>{favourite.name}</h3>
                                    </div>
                                ))
                            ) : (
                                <p className="text-gray-500 text-[14px] p-3">No favourite reports</p>
                            )}

                            <h2 className="text-[14px] font-medium text-[#888EA8] mt-[17px] p-2">Report Category</h2>
                            {catageory.map((item, index) => (
                                <div
                                    onClick={() => handleCategoryClick(item.id)}
                                    className={`flex flex-col mt-4 text-[14px] font-semibold cursor-pointer dark:text-dark-light p-2 ${selectedCategory === item.id ? 'bg-[#F3F4F6] dark:bg-dark' : 'bg-white dark:bg-dark'}`}
                                    key={index}
                                >
                                    <h3>{item.name}</h3>
                                </div>
                            ))}
                        </div>
                        {/* <div className="flex gap-2 items-center text-[14px] font-semibold p-8">{settings}Sales Settings</div> */}
                    </div>
                </div>

                {/* Main Reports Area */}
                <div className="w-full">
                    <REPORTSCENTER />
                    <ALLREPORTS
                        selectedCategory={selectedCategory}
                        onCategoryChange={setSelectedCategory}
                        favourites={favourites} // Pass favourites
                        onToggleFavourite={handleToggleFavourite} // Pass toggle handler
                    />
                </div>
            </div>
        </div>
    );
}
