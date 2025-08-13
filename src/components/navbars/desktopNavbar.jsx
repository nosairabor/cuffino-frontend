"use client";

import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";
import { Playfair_Display } from "next/font/google";
import CustomDropdown from "../customDropdown";
import { FiShoppingCart } from "react-icons/fi";
import useCart from "@/core/zustand/cart.store";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const playFair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair_display",
});

const DesktopNavbar = ({ textColor }) => {
  const [mounted, setMounted] = useState(false);

  const router = useRouter();
  const { getCartItemCount } = useCart();
  const pathname = usePathname(); // e.g., "/shop"
  const page = pathname.replace("/", "").toLowerCase();

  const count = mounted ? getCartItemCount() : 0;

  const isActive = (slug) =>
    page.includes(slug.toLowerCase()) ? "text-[#A86746]" : "";

  const collectionItems = [
    {
      key: "1",
      label: (
        <div
          className=" flex items-center space-x-[13px] cursor-pointer"
          onClick={() => router.push(``)}
        >
          <h6 className=" ">Women's Bubu</h6>
        </div>
      ),
      children: [
        {
          key: "1-1",
          label: "Description",
        },
        {
          key: "1-2",
          label: "Care Instruction",
        },
        {
          key: "1-3",
          label: "Information",
        },
      ],
    },
    {
      key: "2",
      label: "Kimono",
      children: [
        {
          key: "2-1",
          label: "Description",
        },
        {
          key: "2-2",
          label: "Care Instruction",
        },
        {
          key: "2-3",
          label: "Information",
        },
      ],
    },
    {
      key: "3",
      label: "Men's Kaftan",
      children: [
        {
          key: "3-1",
          label: "Description",
        },
        {
          key: "3-2",
          label: "Care Instruction",
        },
        {
          key: "3-3",
          label: "Information",
        },
      ],
    },
    {
      key: "4",
      label: "Pants/Palazzos",
      children: [
        {
          key: "4-1",
          label: "Description",
        },
        {
          key: "4-2",
          label: "Care Instruction",
        },
        {
          key: "4-3",
          label: "Information",
        },
      ],
    },
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="hidden xl:flex justify-center ">
      <div
        className={`text-white w-full 2xl:max-w-[1180px] flex justify-between items-center pt-10 ${textColor}`}
      >
        <Link href={`/`}>
          <div
            className={`${playFair.className}  flex flex-col items-start gap-2`}
          >
            <p className="uppercase text-3xl font-medium">CUFFINO</p>
            <p className="italic text-xs font-normal">Custom Fit for Now</p>
          </div>
        </Link>

        <div className=" xl:ml-[85px] font-bold flex gap-x-9 text-[15px] smallLaptopNavMargin">
          <div className={isActive("collection")}>
            <CustomDropdown items={collectionItems} heading="Collection" />
          </div>
          <div className={isActive("shop")}>
            <CustomDropdown items={collectionItems} heading="Shop" />
          </div>
          <div className={isActive("products")}>
            <CustomDropdown items={collectionItems} heading="Products" />
          </div>
          <div className={`font-normal text-lg ${isActive("sales")}`}>
            <Link href="/sales">Sales</Link>
          </div>
          <div className={isActive("pages")}>
            <CustomDropdown heading="Pages" items={collectionItems} />
          </div>
          <div className={`font-normal text-lg ${isActive("contact")}`}>
            <Link href="/contact">Contact Us</Link>
          </div>

          <Link href="/cart" className=" relative">
            <div className="">
              <FiShoppingCart size={24} />
              {count > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {count}
                </span>
              )}
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};
export default DesktopNavbar;
