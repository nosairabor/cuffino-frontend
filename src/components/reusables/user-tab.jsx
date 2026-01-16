"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  FiUser,
  FiSettings,
  FiLogOut,
  FiFileText,
  FiShoppingBag,
} from "react-icons/fi";
import { FaMapLocationDot } from "react-icons/fa6";

export default function Usertab() {
  const [file, setFile] = useState("/images/client/16.jpg");
  const pathname = usePathname();

  const isActive = (slug) =>
    pathname.includes(slug.toLowerCase()) ? "text-primary" : "";

  function handleChange(e) {
    setFile(URL.createObjectURL(e.target.files[0]));
  }

  return (
    <div className="lg:w-1/4 md:w-1/3 md:px-3">
      <div className="relative ">
        <div className="p-6 rounded-md shadow bg-white">
          <div className=" border-gray-200 py-6">
            <ul className="list-none sidebar-nav mb-0 pb-0" id="navmenu-nav">
              <li className="navbar-item account-menu ms-0">
                <Link
                  href="/user-profile"
                  className={`navbar-link flex items-center py-2 rounded ${
                    isActive("user-profile")
                      ? "text-primary"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span className="me-2 mb-0">
                    <FiUser
                      className={`size-4 ${
                        isActive("user-profile")
                          ? "text-primary"
                          : "text-gray-600"
                      }`}
                    ></FiUser>
                  </span>
                  <h6
                    className={`mb-0 font-medium ${isActive("user-profile")}`}
                  >
                    Profile
                  </h6>
                </Link>
              </li>

              <li className="navbar-item account-menu ms-0">
                <Link
                  href="/user-measurement"
                  className={`navbar-link flex items-center py-2 rounded ${
                    isActive("user-measurement")
                      ? "text-primary"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span className="me-2 mb-0">
                    <FiFileText
                      className={`size-4 ${
                        isActive("user-measurement")
                          ? "text-primary"
                          : "text-gray-600"
                      }`}
                    ></FiFileText>
                  </span>
                  <h6
                    className={`mb-0 font-medium ${isActive(
                      "user-measurement"
                    )}`}
                  >
                    Measurements
                  </h6>
                </Link>
              </li>

              <li className="navbar-item account-menu ms-0">
                <Link
                  href="/user-orders"
                  className={`navbar-link flex items-center py-2 rounded ${
                    isActive("user-orders")
                      ? "text-primary"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span className="me-2 mb-0">
                    <FiShoppingBag
                      className={`size-4 ${
                        isActive("user-orders")
                          ? "text-primary"
                          : "text-gray-600"
                      }`}
                    ></FiShoppingBag>
                  </span>
                  <h6 className={`mb-0 font-medium ${isActive("user-orders")}`}>
                    Orders
                  </h6>
                </Link>
              </li>

              <li className="navbar-item account-menu ms-0">
                <Link
                  href="/user-delivery-address"
                  className={`navbar-link flex items-center py-2 rounded ${
                    isActive("user-delivery-address")
                      ? "text-primary"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span className="me-2 mb-0">
                    <FaMapLocationDot 
                      className={`size-4 ${
                        isActive("user-delivery-address")
                          ? "text-primary"
                          : "text-gray-600"
                      }`}
                    />
                  </span>
                  <h6 className={`mb-0 font-medium ${isActive("user-delivery-address")}`}>
                    Delivery Address
                  </h6>
                </Link>
              </li>

              <li className="navbar-item account-menu ms-0">
                <Link
                  href="/user-setting"
                  className={`navbar-link flex items-center py-2 rounded ${
                    isActive("user-setting")
                      ? "text-primary"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span className="me-2 mb-0">
                    <FiSettings
                      className={`size-4 ${
                        isActive("user-setting")
                          ? "text-primary"
                          : "text-gray-600"
                      }`}
                    ></FiSettings>
                  </span>
                  <h6
                    className={`mb-0 font-medium ${isActive("user-setting")}`}
                  >
                    Settings
                  </h6>
                </Link>
              </li>

              <li
                className={`navbar-item account-menu ms-0 ${
                  pathname === "/lock-screen" ? "active" : ""
                }`}
              >
                <Link
                  href="/login"
                  className="navbar-link text-gray-600 hover:text-gray-900 flex items-center py-2 rounded"
                  onClick={() => {
                    localStorage.clear();
                  }}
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
