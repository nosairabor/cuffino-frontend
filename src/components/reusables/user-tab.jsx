"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  FiUser,
  FiSettings,
  FiLogOut,
  FiFileText,
  FiShoppingBag,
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
          <div className=" border-gray-200 py-6">
            <ul className="list-none sidebar-nav mb-0 pb-0" id="navmenu-nav">
              <li
                className={`navbar-item account-menu ms-0 ${
                  pathname === "/user-profile" ? "text-primary" : ""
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
                  pathname === "/user-measurement" ? "text-primary" : ""
                }`}
              >
                <Link
                  href="/user-measurement"
                  className={`navbar-link flex items-center py-2 rounded ${
                    pathname === "/user-measurement"
                      ? "text-primary"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span className="me-2 mb-0">
                    <FiFileText
                      className={`size-4 ${
                        pathname === "/user-measurement"
                          ? "text-primary"
                          : "text-gray-600"
                      }`}
                    ></FiFileText>
                  </span>
                  <h6 className="mb-0 font-medium">Measurements</h6>
                </Link>
              </li>

              <li
                className={`navbar-item account-menu ms-0 ${
                  pathname === "/user-orders" ? "text-primary" : ""
                }`}
              >
                <Link
                  href="/user-orders"
                  className={`navbar-link flex items-center py-2 rounded ${
                    pathname === "/user-orders"
                      ? "text-primary"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span className="me-2 mb-0">
                    <FiShoppingBag
                      className={`size-4 ${
                        pathname === "/user-orders"
                          ? "text-primary"
                          : "text-gray-600"
                      }`}
                    ></FiShoppingBag>
                  </span>
                  <h6 className="mb-0 font-medium">Orders</h6>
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
