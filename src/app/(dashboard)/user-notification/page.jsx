"use client";

import React from "react";

export default function UserNotification() {
  return (
    <>
      <div className="rounded-md shadow bg-white">
        <div className="p-6 border-b border-gray-200">
          <h5 className="text-lg font-semibold">Account Notifications :</h5>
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
                      >                      </label>
                    </div>
          </div>
        </div>
        </div>
      </div>

      <div className="rounded-md shadow bg-white mt-6">
        <div className="p-6 border-b border-gray-200">
          <h5 className="text-lg font-semibold">Marketing Notifications :</h5>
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
                      >                      </label>
                    </div>
          </div>
        </div>
        </div>
      </div>
    </>
  );
}
