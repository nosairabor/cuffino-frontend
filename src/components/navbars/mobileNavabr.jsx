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
import SideBar from "../reusables/sideBar";
import { FaRegUser } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";
import { ProductServices } from "@/services/product";
import { useRouter } from "next/navigation";

const playFair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair_display",
});

const MobileNavbar = ({ utilityClassName }) => {
  const { getCartItemCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const count = mounted ? getCartItemCount() : 0;

  // Fetch categories from API
  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await ProductServices.getAllCategories();
      if (response.data) {
        const categoryData = response.data;

        // Transform API data to simple array format for mobile sidebar
        const categoryItems = categoryData.map((category) => ({
          id: category.categoryId,
          name: category.categoryName,
          link: `/shop?category=${category.categoryId}`,
        }));

        setCategories(categoryItems);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
      // Fallback to empty array if API fails
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setMounted(true);
    fetchCategories();
  }, []);

  return (
    <>
      <SideBar isOpen={isOpen} setIsOpen={setIsOpen} categories={categories} loading={loading} />
      <div
        className={`pt-6  flex items-center xl:px-0 justify-between xl:hidden ${utilityClassName}`}
      >
        <div className="">
          <Link href={`/`}>
            <div
              className={`${playFair.className} leading-[5px]  flex flex-col items-start `}
            >
              <p className="uppercase text-xl md:text-2xl font-medium">
                CUFFINO
              </p>
              <p className="italic text-[9px] font-normal">
                Custom Fit for Now
              </p>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-x-4">
          {/* <Link href="/login" className=" relative">
            <IoSearch className="text-xl md:text-2xl" />
          </Link> */}

          <Link href="/cart" className=" relative">
            <FiShoppingCart className="text-xl md:text-2xl" />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
          <Link href="/user-account" className="relative">
            <div className="">
              <FaRegUser className="text-xl md:text-2xl"/>
            </div>
          </Link>

          <div className="">
            <div
              className={`${!isOpen ? "block" : "hidden"}`}
              onClick={() => setIsOpen(!isOpen)}
            >
              <RxHamburgerMenu className="text-2xl md:text-2xl" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileNavbar;
