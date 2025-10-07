"use client";

import React from "react";
import DesktopNavbar from "@/components/navbars/desktopNavbar";
import MobileNavbar from "@/components/navbars/mobileNavabr";
import Footer from "@/components/footer";
import Link from "next/link";
import { IoChevronBack } from "react-icons/io5";
import Image from "next/image";

export default function AboutUs() {
  return (
    <div className="">
      {/* Header/Navbar Section */}

      <header className=" linearGradientBackground pb-12">
        <div className="xl:px-[100px]">
          <DesktopNavbar textColor={`!text-black`} />
        </div>
        <MobileNavbar utilityClassName="px-6  md:px-9 lg:px-[100px] " />
        <Link
          href="/shop"
          className="  text-[22px] lg:text-[33px] text-primary flex justify-center items-center pt-[40px] lg:pt-[70px]"
        >
          <p className="text-center">About Us</p>
        </Link>
      </header>

      {/* Main Content Area - Left Blank */}
      <main className="px-6 md:px-9 lg:px-[100px] py-12 flex justify-between">
        <div className="">
          <Image
            src="/assets/images/aboutUs/aboutUsLogo.svg"
            alt="Cuffino"
            width={0}
            height={0}
            className="w-[400px] h-auto"
          />
        </div>
        <div className="">
         {/* insert here */}
        </div>
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}
