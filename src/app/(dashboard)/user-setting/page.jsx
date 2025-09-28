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
import { Form, Formik } from "formik";
import Button from "@/components/button";
import { AuthServices } from "@/services/auth";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import * as Yup from "yup";
import FormikControl from "@/components/formik/formikControl";
import useAuth from "@/core/zustand/auth.store";

export default function UserSetting() {
  const {userId} = useAuth();

  const initialValues = {
    email: "",
    oldPassword: "",
    newPassword: "",
  };

  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email").required("Email is required"),
    oldPassword: Yup.string()
      .required("Please enter your password")
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*:;'><.,/?}{[\]\-_+=])(?=.{8,})/,
        "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character"
      ),
    newPassword: Yup.string()
      .required("Please confirm your password")
      .oneOf([Yup.ref("oldPassword")], "Passwords must match"),
  });

  const mutation = useMutation({
    mutationFn: async (values) => {
      const response = await AuthServices.change_password(values);
      return response?.data;
    },
    onSuccess: (data) => {
      toast.success("Password changed successfully");
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ?? "An unexpected error occurred"
      );
    },
  });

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
                    <Formik
                      initialValues={initialValues}
                      validationSchema={validationSchema}
                      onSubmit={(values) => mutation.mutate(values)}
                    >
                      {(formik) => {
                        return (
                          <Form className="space-y-[20px]">
                            <div className="grid grid-cols-1 gap-5">
                              <FormikControl
                                control="input"
                                type="text"
                                label="Email"
                                name="email"
                                placeholder=""
                                className="!w-full"
                              />
                              <FormikControl
                                control="input"
                                type="password"
                                label="Old password"
                                name="oldPassword"
                                placeholder=""
                                className="!w-full"
                              />
                              <FormikControl
                                control="input"
                                type="password"
                                label="New password"
                                name="newPassword"
                                placeholder=""
                                className="!w-full"
                              />
                            </div>
                            <Button
                              type="submit"
                              disable={mutation.isLoading || !formik.isValid}
                              loading={mutation.isLoading}
                              className="text-white bg-primary rounded-md !min-w-0"
                            >
                              Save password
                            </Button>
                          </Form>
                        );
                      }}
                    </Formik>
                    {/* <form>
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
                    </form> */}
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
