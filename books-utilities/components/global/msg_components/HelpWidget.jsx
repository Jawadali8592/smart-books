"use client";


import { useState } from "react";
import Image from "next/image";


export default function HelpWidget() {
const [query, setQuery] = useState("");


return (
<div className="max-w-md mx-auto p-4 bg-white shadow-lg rounded-xl border border-gray-200">
{/* Header */}
<div className="relative flex items-center bg-blue-600 p-4 rounded-t-xl">
<div className="w-10 h-10 bg-white rounded-md flex items-center justify-center">
<span className="text-blue-600 font-bold text-lg">P</span>
</div>
<div className="absolute right-4 flex space-x-1">
<Image
src="/user1.jpg"
width={32}
height={32}
className="rounded-full  border-white"
alt="User1"
/>
<Image
src="/user2.jpg"
width={32}
height={32}
className="rounded-full  border-white"
alt="User2"
/>
<Image
src="/user3.jpg"
width={32}
height={32}
className="rounded-full  border-white"
alt="User3"
/>
</div>
</div>

  {/* Greeting */}
  <div className="text-center mt-4">
    <h2 className="text-lg font-semibold">Hi there 👋</h2>
    <p className="text-gray-600 text-sm">How can we help?</p>
  </div>

  {/* Chat Options */}
  <div className="space-y-3 mt-4">
    {/* Card 1 */}
    <div className="p-3 border rounded-md cursor-pointer hover:bg-gray-100">
      <h3 className="font-medium text-sm">Have questions? Ask away!</h3>
      <p className="text-xs text-gray-500">We typically reply in a few minutes</p>
    </div>

    {/* Card 2 */}
    <div className="p-3 border rounded-md cursor-pointer hover:bg-gray-100">
      <h3 className="font-medium text-sm">
        Let’s discover how Expedius can boost your business
      </h3>
      <button className="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md text-sm">
        Book a Demo
      </button>
    </div>

    {/* Card 3 */}
    <div className="p-3  rounded-md cursor-pointer hover:bg-gray-100">
      <h3 className="font-medium text-sm">Getting started with Expedius 🚀</h3>
      <p className="text-xs text-gray-500">
        Here is how you can set up Expedius for your organization.
      </p>
    </div>
  </div>

  {/* Search Input */}
  <div className="mt-4 relative">
    <input
      type="text"
      className="pl-10 w-full border rounded-md py-2 text-sm"
      placeholder="Search for help"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
    <span className="absolute left-3 top-2.5 text-gray-500 text-sm">🔍</span>
  </div>

  {/* Footer Navigation */}
  <div className="flex justify-around mt-6 text-gray-500 text-sm">
    <div className="flex flex-col items-center cursor-pointer hover:text-black">
      <span className="text-lg">🏠</span>
      <p>Home</p>
    </div>
    <div className="flex flex-col items-center cursor-pointer hover:text-black">
      <span className="text-lg">💬</span>
      <p>Conversations</p>
    </div>
    <div className="flex flex-col items-center cursor-pointer hover:text-black">
      <span className="text-lg">📞</span>
      <p>Start Chat</p>
    </div>
  </div>
</div>
);
}