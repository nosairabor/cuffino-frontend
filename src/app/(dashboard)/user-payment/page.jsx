"use client";

import React from "react";
import Link from "next/link";
import DesktopNavbar from "@/components/navbars/desktopNavbar";
import MobileNavbar from "@/components/navbars/mobileNavabr";
import { IoChevronBack } from "react-icons/io5";
import Usertab from "@/components/reusables/user-tab";

// import { paymentMethod } from "@/app/data/data";

// Temporary static data to avoid any import issues
const paymentMethod = [
  {
    image: "/images/payments/visa.jpg",
    name: "Visa ending in 4578",
    expires: "Expires in 13/03/2024",
  },
  {
    image: "/images/payments/american-express.jpg",
    name: "American Express ending in 4578",
    expires: "Expires in 05/05/2024",
  },
  {
    image: "/images/payments/discover.jpg",
    name: "Discover ending in 4578",
    expires: "Expires in 19/07/2024",
  },
];

import { FiTrash2 } from "react-icons/fi";

export default function UserPayment() {
  return (
    <div className="">
      <div className="linearGradientBackground pb-12">
        <div className="xl:px-[100px]">
          <DesktopNavbar textColor={`!text-black`} />
        </div>
        <MobileNavbar utilityClassName="px-6 md:px-9 lg:px-[100px]" />
        <Link
          href="/"
          className="px-5 md:px-8 lg:px-[100px] text-[22px] lg:text-[33px] text-primary flex gap-x-1 items-center pt-[40px] lg:pt-[70px]"
        >
          <IoChevronBack className="font-black" />
          <p>Payment</p>
        </Link>
      </div>

      <section className="relative lg:pb-24 pb-16">
        <div className="md:px-[120px] relative pt-[40px] md:pt-[70px]">
          <div className="md:flex md:gap-x-12">
            <Usertab />

            <div className="lg:w-3/4 md:w-2/3 md:px-3 mt-6 md:mt-0">
              <div className="rounded-md shadow bg-white">
                <div className="p-6 md:flex justify-between items-center border-b border-gray-200">
                  <div className="mb-4 md:mb-0">
                    <h5 className="text-xl font-semibold">Current Plan</h5>
                  </div>
                  <Link
                    href=""
                    className="py-2 px-5 inline-block font-semibold tracking-wide align-middle duration-500 text-base text-center bg-primary text-white rounded-md"
                  >
                    Switch to Annual Plan
                  </Link>
                </div>

                <div className="p-6">
                  <h5 className="text-2xl font-semibold">$18/Monthly</h5>
                  <p className="text-gray-500 mt-2">
                    Your next monthly charge of $18 will be applied to your
                    primary payment method on July 20, 2022.
                  </p>
                </div>
              </div>

              <div className="rounded-md shadow bg-white mt-6">
                <div className="p-6 border-b border-gray-200">
                  <h5 className="text-xl font-semibold">Payment Methods</h5>
                  <p className="text-gray-500 mt-2">
                    Primary payment method is used by default
                  </p>
                </div>

                <div className="px-6">
                  <ul>
                    {paymentMethod && paymentMethod.length > 0 ? (
                      paymentMethod.map((item, index) => {
                        return (
                          <li
                            className="flex justify-between items-center py-6 border-t border-gray-200"
                            key={index}
                          >
                            <div className="flex items-center">
                              <img
                                src={item?.image || "/placeholder.png"}
                                width={48}
                                height={30}
                                className="rounded shadow w-12"
                                alt=""
                              />

                              <div className="ms-3">
                                <p className="font-semibold">
                                  {item?.name || "Unknown"}
                                </p>
                                <p className="text-gray-500 text-sm">
                                  {item?.expires || "N/A"}
                                </p>
                              </div>
                            </div>

                            <div>
                              <Link
                                href=""
                                className="size-9 inline-flex items-center justify-center tracking-wide align-middle duration-500 text-base text-center bg-red-600/5 hover:bg-red-600 text-red-600 hover:text-white rounded-full"
                              >
                                <FiTrash2 className="h-4 w-4"></FiTrash2>
                              </Link>
                            </div>
                          </li>
                        );
                      })
                    ) : (
                      <li className="text-center py-6 text-gray-500">
                        No payment methods found
                      </li>
                    )}

                    <li className="flex justify-center items-center py-6 border-t border-gray-200">
                      <button className="py-2 px-5 inline-block font-semibold tracking-wide align-middle duration-500 text-base text-center bg-primary text-white rounded-md">
                        Add Payment Method
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
