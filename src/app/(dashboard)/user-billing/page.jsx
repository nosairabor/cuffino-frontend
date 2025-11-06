"use client";

import React from "react";
import Link from "next/link";
import { FiEdit, FiMapPin, FiPhone } from "react-icons/fi";

export default function UserBilling() {
  return (
    <>
      <div className="p-6 rounded-md shadow bg-white">
        <h6 className="text-gray-500 mb-0">
          The following addresses will be used on the checkout page by default.
        </h6>
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-6 mt-6">
          <div className="">
            <div className="flex items-center mb-4 justify-between">
              <h5 className="text-xl font-medium">Billing Address:</h5>
              <Link href="#" className="text-primary text-lg">
                <FiEdit className="size-4"></FiEdit>
              </Link>
            </div>
            <div className="pt-4 border-t border-gray-200">
              <p className="text-lg font-medium mb-2">Jesus Zamora</p>

              <ul className="list-none">
                <li className="flex ms-0">
                  <FiMapPin className="size-4 me-2 mt-1"></FiMapPin>
                  <p className="text-gray-500">
                    C/54 Northwest Freeway, Suite 558, <br /> Houston, USA 485
                  </p>
                </li>

                <li className="flex ms-0 mt-1">
                  <FiPhone className="size-4 me-2 mt-1"></FiPhone>
                  <p className="text-gray-500">+123 897 5468</p>
                </li>
              </ul>
            </div>
          </div>

          <div className="">
            <div className="flex items-center mb-4 justify-between">
              <h5 className="text-xl font-medium">Shipping Address:</h5>
              <Link href="#" className="text-primary text-lg">
                <FiEdit className="size-4"></FiEdit>
              </Link>
            </div>
            <div className="pt-4 border-t border-gray-200">
              <p className="text-lg font-medium mb-2">Jesus Zamora</p>

              <ul className="list-none">
                <li className="flex ms-0">
                  <FiMapPin className="size-4 me-2 mt-1"></FiMapPin>
                  <p className="text-gray-500">
                    C/54 Northwest Freeway, Suite 558, <br /> Houston, USA 485
                  </p>
                </li>

                <li className="flex ms-0 mt-1">
                  <FiPhone className="size-4 me-2 mt-1"></FiPhone>
                  <p className="text-gray-500">+123 897 5468</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
