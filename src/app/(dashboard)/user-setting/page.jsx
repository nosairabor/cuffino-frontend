"use client";

import React from "react";
import Link from "next/link";
import DesktopNavbar from "@/components/navbars/desktopNavbar";
import MobileNavbar from "@/components/navbars/mobileNavabr";
import { IoChevronBack } from "react-icons/io5";
import Usertab from "@/components/reusables/user-tab";

import {
  FiUser,
  FiUserCheck,
  FiMail,
  FiBookmark,
  FiMessageCircle,
  FiPhone,
  FiGlobe,
  FiKey,
} from "react-icons/fi";

export default function UserSetting() {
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
          <p>Settings</p>
        </Link>
      </div>

      <section className="relative lg:pb-24 pb-16">
        <div className="md:px-[120px] relative pt-[40px] md:pt-[70px]">
          <div className="md:flex md:gap-x-12">
            <Usertab />

            <div className="lg:w-3/4 md:w-2/3 md:px-3 mt-6 md:mt-0">
              <div className="p-6 rounded-md shadow bg-white">
                <h5 className="text-lg font-semibold mb-4">
                  Personal Detail :
                </h5>
                <form>
                  <div className="grid lg:grid-cols-2 grid-cols-1 gap-5">
                    <div>
                      <label className="form-label font-medium">
                        First Name : <span className="text-red-600">*</span>
                      </label>
                      <div className="form-icon relative mt-2">
                        <FiUser className="w-4 h-4 absolute top-3 start-4"></FiUser>
                        <input
                          type="text"
                          className="ps-12 w-full py-2 px-3 h-10 bg-transparent bg-white text-gray-900 rounded outline-none border border-gray-100 border-gray-300 focus:ring-0"
                          placeholder="First Name:"
                          id="firstname"
                          name="name"
                          required=""
                        />
                      </div>
                    </div>
                    <div>
                      <label className="form-label font-medium">
                        Last Name : <span className="text-red-600">*</span>
                      </label>
                      <div className="form-icon relative mt-2">
                        <FiUserCheck className="w-4 h-4 absolute top-3 start-4"></FiUserCheck>
                        <input
                          type="text"
                          className="ps-12 w-full py-2 px-3 h-10 bg-transparent bg-white text-gray-900 rounded outline-none border border-gray-100 border-gray-300 focus:ring-0"
                          placeholder="Last Name:"
                          id="lastname"
                          name="name"
                          required=""
                        />
                      </div>
                    </div>
                    <div>
                      <label className="form-label font-medium">
                        Your Email : <span className="text-red-600">*</span>
                      </label>
                      <div className="form-icon relative mt-2">
                        <FiMail className="w-4 h-4 absolute top-3 start-4"></FiMail>
                        <input
                          type="email"
                          className="ps-12 w-full py-2 px-3 h-10 bg-transparent bg-white text-gray-900 rounded outline-none border border-gray-100 border-gray-300 focus:ring-0"
                          placeholder="Email"
                          name="email"
                          required=""
                        />
                      </div>
                    </div>
                    <div>
                      <label className="form-label font-medium">
                        Occupation :{" "}
                      </label>
                      <div className="form-icon relative mt-2">
                        <FiBookmark className="w-4 h-4 absolute top-3 start-4"></FiBookmark>
                        <input
                          name="name"
                          id="occupation"
                          type="text"
                          className="ps-12 w-full py-2 px-3 h-10 bg-transparent bg-white text-gray-900 rounded outline-none border border-gray-100 border-gray-300 focus:ring-0"
                          placeholder="Occupation :"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1">
                    <div className="mt-5">
                      <label className="form-label font-medium">
                        Description :{" "}
                      </label>
                      <div className="form-icon relative mt-2">
                        <FiMessageCircle className="w-4 h-4 absolute top-3 start-4"></FiMessageCircle>
                        <textarea
                          name="comments"
                          id="comments"
                          className="ps-11 w-full py-2 px-3 h-28 bg-transparent bg-white text-gray-900 rounded outline-none border border-gray-100 border-gray-300 focus:ring-0"
                          placeholder="Message :"
                        ></textarea>
                      </div>
                    </div>
                  </div>

                  <input
                    type="submit"
                    id="submit"
                    name="send"
                    className="py-2 px-5 inline-block font-semibold tracking-wide align-middle duration-500 text-base text-center bg-primary text-white rounded-md mt-5"
                    value="Save Changes"
                  />
                </form>
              </div>

              <div className="p-6 rounded-md shadow bg-white mt-6">
                <div className="grid lg:grid-cols-2 grid-cols-1 gap-5">
                  <div>
                    <h5 className="text-lg font-semibold mb-4">
                      Contact Info :
                    </h5>

                    <form>
                      <div className="grid grid-cols-1 gap-5">
                        <div>
                          <label className="form-label font-medium">
                            Phone No. :
                          </label>
                          <div className="form-icon relative mt-2">
                            <FiPhone className="w-4 h-4 absolute top-3 start-4"></FiPhone>
                            <input
                              name="number"
                              id="number"
                              type="number"
                              className="ps-12 w-full py-2 px-3 h-10 bg-transparent bg-white text-gray-900 rounded outline-none border border-gray-100 border-gray-300 focus:ring-0"
                              placeholder="Phone :"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="form-label font-medium">
                            Website :
                          </label>
                          <div className="form-icon relative mt-2">
                            <FiGlobe className="w-4 h-4 absolute top-3 start-4"></FiGlobe>
                            <input
                              name="url"
                              id="url"
                              type="url"
                              className="ps-12 w-full py-2 px-3 h-10 bg-transparent bg-white text-gray-900 rounded outline-none border border-gray-100 border-gray-300 focus:ring-0"
                              placeholder="Url :"
                            />
                          </div>
                        </div>
                      </div>

                      <button className="py-2 px-5 inline-block font-semibold tracking-wide align-middle duration-500 text-base text-center bg-primary text-white rounded-md mt-5">
                        Add
                      </button>
                    </form>
                  </div>

                  <div>
                    <h5 className="text-lg font-semibold mb-4">
                      Change password :
                    </h5>
                    <form>
                      <div className="grid grid-cols-1 gap-5">
                        <div>
                          <label className="form-label font-medium">
                            Old password :
                          </label>
                          <div className="form-icon relative mt-2">
                            <FiKey className="w-4 h-4 absolute top-3 start-4"></FiKey>
                            <input
                              type="password"
                              className="ps-12 w-full py-2 px-3 h-10 bg-transparent bg-white text-gray-900 rounded outline-none border border-gray-100 border-gray-300 focus:ring-0"
                              placeholder="Old password"
                              required=""
                            />
                          </div>
                        </div>

                        <div>
                          <label className="form-label font-medium">
                            New password :
                          </label>
                          <div className="form-icon relative mt-2">
                            <FiKey className="w-4 h-4 absolute top-3 start-4"></FiKey>
                            <input
                              type="password"
                              className="ps-12 w-full py-2 px-3 h-10 bg-transparent bg-white text-gray-900 rounded outline-none border border-gray-100 border-gray-300 focus:ring-0"
                              placeholder="New password"
                              required=""
                            />
                          </div>
                        </div>

                        <div>
                          <label className="form-label font-medium">
                            Re-type New password :
                          </label>
                          <div className="form-icon relative mt-2">
                            <FiKey className="w-4 h-4 absolute top-3 start-4"></FiKey>
                            <input
                              type="password"
                              className="ps-12 w-full py-2 px-3 h-10 bg-transparent bg-white text-gray-900 rounded outline-none border border-gray-100 border-gray-300 focus:ring-0"
                              placeholder="Re-type New password"
                              required=""
                            />
                          </div>
                        </div>
                      </div>

                      <button className="py-2 px-5 inline-block font-semibold tracking-wide align-middle duration-500 text-base text-center bg-primary text-white rounded-md mt-5">
                        Save password
                      </button>
                    </form>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-md shadow bg-white mt-6">
                <h5 className="text-lg font-semibold mb-5 text-red-600">
                  Delete Account :
                </h5>

                <p className="text-gray-500 mb-4">
                  Do you want to delete the account? Please press below "Delete"
                  button
                </p>

                <Link
                  href=""
                  className="py-2 px-5 inline-block font-semibold tracking-wide align-middle duration-500 text-base text-center bg-red-600 text-white rounded-md"
                >
                  Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
