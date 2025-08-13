"use client";
import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";
import { useEffect, useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";
import { Playfair_Display } from "next/font/google";
import { FiShoppingCart } from "react-icons/fi";
import useCart from "@/core/zustand/cart.store";

const playFair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair_display",
});

const MobileNavbar = () => {
  const { getCartItemCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const count = mounted ? getCartItemCount() : 0;

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      {/* <SideBar isOpen={isOpen} setIsOpen={setIsOpen}/> */}
      <div className="pt-6  flex items-center px-6 xl:px-0 justify-between xl:hidden">
        <div className="">
          <Link href={`/`}>
            <div
              className={`${playFair.className} leading-[5px]  flex flex-col items-start `}
            >
              <p className="uppercase text-xl font-medium">CUFFINO</p>
              <p className="italic text-[9px] font-normal">
                Custom Fit for Now
              </p>
            </div>
          </Link>
        </div>

        <div className="flex gap-x-4">
          <Link href="/cart" className=" relative">
            <FiShoppingCart className="text-xl" />
             {count > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {count}
                </span>
              )}
          </Link>
          <div className="">
            {!isOpen ? (
              <div
                className={`${!isOpen ? "block" : "hidden"}`}
                onClick={() => setIsOpen(!isOpen)}
              >
                <RxHamburgerMenu className="text-xl" />
              </div>
            ) : (
              <div
                className={`${isOpen ? "block" : "hidden"}`}
                onClick={() => setIsOpen(!isOpen)}
              >
                <IoMdClose className="text-xl" />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileNavbar;
