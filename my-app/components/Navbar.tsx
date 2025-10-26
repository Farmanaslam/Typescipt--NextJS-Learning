"use client";
import { Search } from "lucide-react";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { ChangeEvent } from "react";
export const Navbar = () => {
  const router = useRouter();
  const handleChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set("searchTerm", e.target.value);
    const searchQquery = urlParams.toString();
    router.push(`/search?${searchQquery}`);
  };
  return (
    <nav className="px-4 md:px-12 py-4 md:py-6 bg-white text-black">
      <div className="flex justify-between items-center">
        <Link
          href={"/"}
          className="hidden md:inline-block text-lg font-semibold"
        >
          Zwatches
        </Link>
        <div className="relative max-w-[300px] md:w-[400px]">
          <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            onChange={handleChange}
            placeholder="Search..."
            className="h-9 relative pl-10 border border-black/70 text-sm rounded-lg w-full py-2 px-3 focus:outline-none bg-transparent"
          />
        </div>
        <Link href={"/add-product"}>
          <button className="bg-[#212529] text-white px-3 py-2 rounded-md cursor-pointer">
            Add Product
          </button>
        </Link>
      </div>
    </nav>
  );
};
