"use client";

import React from "react";
import DesktopNavbar from "@/components/navbars/desktopNavbar";
import MobileNavbar from "@/components/navbars/mobileNavabr";
import Footer from "@/components/footer";
import Link from "next/link";
import { IoChevronBack } from "react-icons/io5";
import Image from "next/image";
import { FiPhone, FiMapPin } from "react-icons/fi";
import { Playfair_Display } from "next/font/google";

const playFair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair_display",
});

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
          className="  text-[24px] md:text-[30px] lg:text-[33px] text-primary flex justify-center items-center pt-[40px] lg:pt-[70px]"
        >
          <p className="text-center">About Us</p>
        </Link>
      </header>

      {/* Main Content Area - Left Blank */}
      <main className="px-6 md:px-9 lg:px-[100px] py-[100px] flex lg:flex-row items-center flex-col gap-y-7 md:gap-y-12 md:gap-x-[90px] justify-between">
        <div className="">
          <Image
            src="/assets/images/aboutUs/aboutUsLogo.svg"
            alt="Cuffino"
            width={0}
            height={0}
            className="w-[400px] h-auto"
          />
        </div>
        <div className="w-full max-w-[600px]">
          {/* CUFFINO Header */}
          <h1 className={` text-primary text-2xl md:text-3xl font-medium`}>
            CUFFINO
          </h1>

          {/* Tagline */}
          <h2 className="text-lg md:text-xl font-normal pt-3 xl:pt-6">
            Custom Fit for Now
          </h2>

          {/* Description */}
          <p className="text-base font-light md:text-lg text-justify  pt-6">
            Cuffino is a fashion e-commerce platform where you can order
            custom-made African prints/clothes. The prints are expertly crafted
            and sewn in Nigeria and shipped to you, in the US. Our team ensures
            smooth management of the entire production cycle, from order
            placement to tailor assignment, production, shipping, and returns.
            We focus on quality material, and good design made just for you.
          </p>

          {/* Phone and Location Section */}
          <div className="flex flex-col gap-y-6">
            <div className="flex items-start gap-4 pt-6">
              <div className="mt-1">
                <FiPhone size={32} className="text-black" />
              </div>
              <div>
                <p className="text-lg md:text-xl font-medium mb-1">Phone</p>
                <a
                  href="tel:+15253446854"
                  className="text-primary text-base md:text-lg hover:underline"
                >
                  +152 534-468-854
                </a>
              </div>
            </div>

            {/* Location Section */}
            <div className="flex items-start gap-4">
              <div className="mt-1">
                <FiMapPin size={32} className="text-black" />
              </div>
              <div>
                <p className="text-lg md:text-xl font-medium mb-1">Location</p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary text-base md:text-lg hover:underline"
                >
                  View on Google Map
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}
