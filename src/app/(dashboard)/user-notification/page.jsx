"use client";

import React from "react";
import Link from "next/link";
import DesktopNavbar from "@/components/navbars/desktopNavbar";
import MobileNavbar from "@/components/navbars/mobileNavabr";
import { IoChevronBack } from "react-icons/io5";
import Usertab from "@/components/reusables/user-tab";

export default function UserNotification() {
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
          <p>Notifications</p>
        </Link>
      </div>

      <section className="relative lg:pb-24 pb-16">
        <div className="md:px-[120px] relative pt-[40px] md:pt-[70px]">
          <div className="md:flex md:gap-x-12">
            <Usertab />

            <div className="lg:w-3/4 md:w-2/3 md:px-3 mt-6 md:mt-0">
              <div className="rounded-md shadow bg-white">
                <div className="p-6 border-b border-gray-200">
                  <h5 className="text-lg font-semibold">
                    Account Notifications :
                  </h5>
                </div>

                <div className="p-6">
                  <div className="flex justify-between pb-4">
                    <h6 className="mb-0 font-medium">
                      When someone mentions me
                    </h6>
                    <div className="">
                      <input
                        className="form-checkbox rounded border-gray-100 dark:border-gray-800 text-primary focus:border-primary focus:ring focus:ring-offset-0 focus:ring-primary focus:ring-opacity-50"
                        type="checkbox"
                        value=""
                        readOnly
                        id="noti1"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="noti1"
                      ></label>
                    </div>
                  </div>
                  <div className="flex justify-between py-4 border-t border-gray-200">
                    <h6 className="mb-0 font-medium">
                      When someone follows me
                    </h6>
                    <div className="">
                      <input
                        className="form-checkbox rounded border-gray-100 dark:border-gray-800 text-primary focus:border-primary focus:ring focus:ring-offset-0 focus:ring-primary focus:ring-opacity-50"
                        type="checkbox"
                        value=""
                        readOnly
                        defaultChecked
                        id="noti2"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="noti2"
                      ></label>
                    </div>
                  </div>
                  <div className="flex justify-between py-4 border-t border-gray-200">
                    <h6 className="mb-0 font-medium">
                      When shares my activity
                    </h6>
                    <div className="">
                      <input
                        className="form-checkbox rounded border-gray-100 dark:border-gray-800 text-primary focus:border-primary focus:ring focus:ring-offset-0 focus:ring-primary focus:ring-opacity-50"
                        type="checkbox"
                        value=""
                        readOnly
                        id="noti3"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="noti3"
                      ></label>
                    </div>
                  </div>
                  <div className="flex justify-between py-4 border-t border-gray-200">
                    <h6 className="mb-0 font-medium">
                      When someone messages me
                    </h6>
                    <div className="">
                      <input
                        className="form-checkbox rounded border-gray-100 dark:border-gray-800 text-primary focus:border-primary focus:ring focus:ring-offset-0 focus:ring-primary focus:ring-opacity-50"
                        type="checkbox"
                        value=""
                        readOnly
                        id="noti4"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="noti4"
                      ></label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-md shadow bg-white mt-6">
                <div className="p-6 border-b border-gray-200">
                  <h5 className="text-lg font-semibold">
                    Marketing Notifications :
                  </h5>
                </div>

                <div className="p-6">
                  <div className="flex justify-between pb-4">
                    <h6 className="mb-0 font-medium">
                      There is a sale or promotion
                    </h6>
                    <div className="">
                      <input
                        className="form-checkbox rounded border-gray-100 dark:border-gray-800 text-primary focus:border-primary focus:ring focus:ring-offset-0 focus:ring-primary focus:ring-opacity-50"
                        type="checkbox"
                        value=""
                        readOnly
                        id="noti5"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="noti5"
                      ></label>
                    </div>
                  </div>
                  <div className="flex justify-between py-4 border-t border-gray-200">
                    <h6 className="mb-0 font-medium">Company news</h6>
                    <div className="">
                      <input
                        className="form-checkbox rounded border-gray-100 dark:border-gray-800 text-primary focus:border-primary focus:ring focus:ring-offset-0 focus:ring-primary focus:ring-opacity-50"
                        type="checkbox"
                        value=""
                        readOnly
                        id="noti6"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="noti6"
                      ></label>
                    </div>
                  </div>
                  <div className="flex justify-between py-4 border-t border-gray-200">
                    <h6 className="mb-0 font-medium">Weekly jobs</h6>
                    <div className="">
                      <input
                        className="form-checkbox rounded border-gray-100 dark:border-gray-800 text-primary focus:border-primary focus:ring focus:ring-offset-0 focus:ring-primary focus:ring-opacity-50"
                        type="checkbox"
                        value=""
                        readOnly
                        defaultChecked
                        id="noti7"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="noti7"
                      ></label>
                    </div>
                  </div>
                  <div className="flex justify-between py-4 border-t border-gray-200">
                    <h6 className="mb-0 font-medium">Unsubscribe News</h6>
                    <div className="">
                      <input
                        className="form-checkbox rounded border-gray-100 dark:border-gray-800 text-primary focus:border-primary focus:ring focus:ring-offset-0 focus:ring-primary focus:ring-opacity-50"
                        type="checkbox"
                        value=""
                        readOnly
                        defaultChecked
                        id="noti8"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="noti8"
                      ></label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
