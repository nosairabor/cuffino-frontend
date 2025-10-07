"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  FiUser,
  FiEdit,
  FiCreditCard,
  FiFileText,
  FiShare2,
  FiBell,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

export default function Usertab() {
  const [file, setFile] = useState("/images/client/16.jpg");
  const [pathname, setPathname] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPathname(window.location.pathname);
    }
  }, []);

  function handleChange(e) {
    setFile(URL.createObjectURL(e.target.files[0]));
  }

  return (
    <div className="lg:w-1/4 md:w-1/3 md:px-3">
      <div className="relative ">
        <div className="p-6 rounded-md shadow bg-white">
          <div className="profile-pic text-center mb-5">
            <input
              id="pro-img"
              name="profile-image"
              type="file"
              className="hidden"
              onChange={(e) => handleChange(e)}
            />
            <div>
              <div className="relative h-28 w-28 mx-auto">
                <Image
                  src={file}
                  width={0}
                  height={0}
                  sizes="100vw"
                  style={{ width: "100%", height: "auto" }}
                  className="rounded-full shadow ring-4 ring-gray-100"
                  id="profile-image"
                  alt=""
                />
                <label
                  className="absolute inset-0 cursor-pointer"
                  htmlFor="pro-img"
                ></label>
              </div>

              <div className="mt-4">
                <h5 className="text-lg font-semibold text-gray-900">
                  Jesus Zamora
                </h5>
                <p className="text-gray-500">jesus@hotmail.com</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 py-6">
            <ul className="list-none sidebar-nav mb-0 pb-0" id="navmenu-nav">
              <li
                className={`navbar-item account-menu ms-0 ${
                  pathname === "/user-account" ? "active" : ""
                }`}
              >
                <Link
                  href="/user-account"
                  className={`navbar-link flex items-center py-2 rounded ${
                    pathname === "/user-account"
                      ? "text-primary"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span className="me-2 mb-0">
                    <FiUser
                      className={`size-4 ${
                        pathname === "/user-account"
                          ? "text-primary"
                          : "text-gray-600"
                      }`}
                    ></FiUser>
                  </span>
                  <h6 className="mb-0 font-medium">Account</h6>
                </Link>
              </li>

              <li
                className={`navbar-item account-menu ms-0 ${
                  pathname === "/user-profile" ? "active" : ""
                }`}
              >
                <Link
                  href="/user-profile"
                  className={`navbar-link flex items-center py-2 rounded ${
                    pathname === "/user-profile"
                      ? "text-primary"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span className="me-2 mb-0">
                    <FiUser
                      className={`size-4 ${
                        pathname === "/user-profile"
                          ? "text-primary"
                          : "text-gray-600"
                      }`}
                    ></FiUser>
                  </span>
                  <h6 className="mb-0 font-medium">Profile</h6>
                </Link>
              </li>

              <li
                className={`navbar-item account-menu ms-0 ${
                  pathname === "/user-billing" ? "active" : ""
                }`}
              >
                <Link
                  href="/user-billing"
                  className={`navbar-link flex items-center py-2 rounded ${
                    pathname === "/user-billing"
                      ? "text-primary"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span className="me-2 mb-0">
                    <FiEdit
                      className={`size-4 ${
                        pathname === "/user-billing"
                          ? "text-primary"
                          : "text-gray-600"
                      }`}
                    ></FiEdit>
                  </span>
                  <h6 className="mb-0 font-medium">Billing Info</h6>
                </Link>
              </li>

              <li
                className={`navbar-item account-menu ms-0 ${
                  pathname === "/user-payment" ? "active" : ""
                }`}
              >
                <Link
                  href="/user-payment"
                  className={`navbar-link flex items-center py-2 rounded ${
                    pathname === "/user-payment"
                      ? "text-primary"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span className="me-2 mb-0">
                    <FiCreditCard
                      className={`size-4 ${
                        pathname === "/user-payment"
                          ? "text-primary"
                          : "text-gray-600"
                      }`}
                    ></FiCreditCard>
                  </span>
                  <h6 className="mb-0 font-medium">Payment</h6>
                </Link>
              </li>
              {/* <li
                className={`navbar-item account-menu ms-0 ${
                  pathname === "/user-social" ? "active" : ""
                }`}
              >
                <Link
                  href="/user-social"
                  className={`navbar-link flex items-center py-2 rounded ${
                    pathname === "/user-social"
                      ? "text-primary"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span className="me-2 mb-0">
                    <FiShare2
                      className={`size-4 ${
                        pathname === "/user-social"
                          ? "text-primary"
                          : "text-gray-600"
                      }`}
                    ></FiShare2>
                  </span>
                  <h6 className="mb-0 font-medium">Social Profile</h6>
                </Link>
              </li> */}

              <li
                className={`navbar-item account-menu ms-0 ${
                  pathname === "/user-notification" ? "active" : ""
                }`}
              >
                <Link
                  href="/user-notification"
                  className={`navbar-link flex items-center py-2 rounded ${
                    pathname === "/user-notification"
                      ? "text-primary"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span className="me-2 mb-0">
                    <FiBell
                      className={`size-4 ${
                        pathname === "/user-notification"
                          ? "text-primary"
                          : "text-gray-600"
                      }`}
                    ></FiBell>
                  </span>
                  <h6 className="mb-0 font-medium">Notifications</h6>
                </Link>
              </li>

              <li
                className={`navbar-item account-menu ms-0 ${
                  pathname === "/user-setting" ? "active" : ""
                }`}
              >
                <Link
                  href="/user-setting"
                  className={`navbar-link flex items-center py-2 rounded ${
                    pathname === "/user-setting"
                      ? "text-primary"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span className="me-2 mb-0">
                    <FiSettings
                      className={`size-4 ${
                        pathname === "/user-setting"
                          ? "text-primary"
                          : "text-gray-600"
                      }`}
                    ></FiSettings>
                  </span>
                  <h6 className="mb-0 font-medium">Settings</h6>
                </Link>
              </li>

              <li
                className={`navbar-item account-menu ms-0 ${
                  pathname === "/lock-screen" ? "active" : ""
                }`}
              >
                <Link
                  href="/lock-screen"
                  className="navbar-link text-gray-600 hover:text-gray-900 flex items-center py-2 rounded"
                >
                  <span className="me-2 mb-0">
                    <FiLogOut className="size-4 text-gray-600"></FiLogOut>
                  </span>
                  <h6 className="mb-0 font-medium">Sign Out</h6>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
