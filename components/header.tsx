"use client";

import { Clapperboard, ScanQrCode } from "lucide-react";
import { ThemeChanger } from "./theme";
import Link from "next/link";

export const HeaderLay = () => {
  return (
    <header className="sticky top-0 w-full  px-4 md:px-8   lg:px-20  p-5. m-auto  md:w-full lg:w-7xl h-16  bg-white dark:bg-[#111213] z-50 flex flex-row justify-between border-b border-[#E7E5E4]  dark:border-[#1C1C1C]">
      <Link href={"/"} className="flex flex-row gap-0.5 items-center">
        <div className=" flex flex-row gap-0.5 items-center ">
          <div className="h-9.5 w-9.5 flex justify-center items-center rounded-[10px] bg-[#9F0712]">
            <Clapperboard className="w-5 text-[#FFFFFF]" />
          </div>
          <div className="text-[24px]  font-black">Box office</div>
        </div>
      </Link>
      <div className="  flex flex-row gap-4 justify-center items-center">
        <div className=" text-[14px]">Now showing</div>

        <Link href={"/scan"}
          className="h-8 w-8 flex justify-center items-center"
          
        >
          <ScanQrCode className=" h-5" />
        </Link>
        <div>
          <ThemeChanger />
        </div>
      </div>
    </header>
  );
};
