"use client";

import React from "react";
import Link from "next/link";
import DesktopNavbar from "@/components/navbars/desktopNavbar";
import MobileNavbar from "@/components/navbars/mobileNavabr";
import { IoChevronBack } from "react-icons/io5";
import Usertab from "@/components/reusables/user-tab";

import { userFvtItem, userOrder } from "@/app/data/data";
import { FiTrash2 } from "react-icons/fi";

export default function UserAccount() {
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
          <p>Account</p>
        </Link>
      </div>

      <section className="relative lg:pb-24 pb-16">
        <div className="px-4 md:px-[120px] relative pt-[40px] md:pt-[70px]">
          <div className="md:flex md:gap-x-12">
            <Usertab />

            <div className="lg:w-3/4 md:w-2/3 md:px-3 mt-6 md:mt-0">
              <h5 className="text-lg font-semibold mb-6">My Orders</h5>
              <div className="relative overflow-x-auto shadow  rounded-md">
                <table className="w-full text-start text-gray-600">
                  <thead className="text-sm uppercase bg-slate-50 bg-gray-50">
                    <tr className="text-start">
                      <th
                        scope="col"
                        className="px-2 py-3 text-start"
                        style={{ minWidth: "104px" }}
                      >
                        Order no.
                      </th>
                      <th
                        scope="col"
                        className="px-2 py-3 text-start"
                        style={{ minWidth: "140px" }}
                      >
                        Date
                      </th>
                      <th
                        scope="col"
                        className="px-2 py-3 text-start"
                        style={{ minWidth: "120px" }}
                      >
                        Status
                      </th>
                      <th
                        scope="col"
                        className="px-2 py-3 text-start"
                        style={{ minWidth: "140px" }}
                      >
                        Total
                      </th>
                      <th
                        scope="col"
                        className="px-2 py-3 text-start"
                        style={{ minWidth: "100px" }}
                      >
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {userOrder.map((item, index) => {
                      return (
                        <tr
                          className="bg-white bg-white text-start"
                          key={index}
                        >
                          <th className="px-2 py-3 text-start" scope="row">
                            {item.no}
                          </th>
                          <td className="px-2 py-3 text-start">{item.date}</td>
                          {item.status === "Delivered" && (
                            <td className="px-2 py-3 text-start text-green-600">
                              Delivered
                            </td>
                          )}
                          {item.status === "Processing" && (
                            <td className="px-2 py-3 text-start text-slate-400">
                              Processing
                            </td>
                          )}
                          {item.status === "Canceled" && (
                            <td className="px-2 py-3 text-start text-red-600">
                              Canceled
                            </td>
                          )}
                          <td className="px-2 py-3 text-start">
                            {item.total}
                            <span className="text-slate-400">{item.item}</span>
                          </td>
                          <td className="px-2 py-3 text-start">
                            <Link href="#" className="text-primary">
                              View <i className="mdi mdi-chevron-right"></i>
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <h5 className="text-lg font-semibold my-6">My favourite Items</h5>

              <div className="rounded-md shadow  p-6 py-0">
                <ul>
                  {userFvtItem.map((item, index) => {
                    return (
                      <li
                        className="flex justify-between items-center py-6 border-t first-of-type:border-0 border-gray-100 dark:border-gray-700"
                        key={index}
                      >
                        <div className="flex items-center">
                          <img
                            src={item.image}
                            width={64}
                            height={83}
                            className="rounded shadow w-16"
                            alt=""
                          />

                          <div className="ms-4">
                            <Link
                              href=""
                              className="font-semibold hover:text-primary"
                            >
                              Ladies Top
                            </Link>
                            <p className="text-green-600 text-sm mt-1">
                              $16.00 <del className="text-red-600">$21.00</del>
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
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
