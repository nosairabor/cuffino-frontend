"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

// import Switcher from "../../../components/switcher";
import BackToHome from "@/components/helpers/back-to-home";
import { Form, Formik } from "formik";
import FormikControl from "@/components/formik/formikControl";
import { TextError } from "@/components/utils";
import { AuthServices } from "@/services/auth";
import { useMutation } from "react-query";
import * as Yup from "yup";
import Button from "@/components/button";
import { useRouter } from "next/navigation";
import useAuth from "@/core/zustand/auth.store";
import { useSearchParams } from "next/navigation";

export default function Login() {
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();

  const initialValues = {
    username: "",
    password: "",
    rememberMe: false,
  };

  const validationSchema = Yup.object({
    username: Yup.string().required("Please enter your username"),
    password: Yup.string().required("Please enter your password"),
    // .matches(
    //   /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*:;'><.,/?}{[\]\-_+=])(?=.{8,})/,
    //   "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character"
    // ),
  });

  const mutation = useMutation(
    async (values) => {
      return AuthServices.login_user({
        username: values.username,
        password: values.password,
      });
    },
    {
      onSuccess: (data) => {
        localStorage.setItem("token", data?.data?.token);
        useAuth.getState().setUser(data?.data?.user);

        const from = searchParams.get("from") || "/";
        router.push(from); //check if there's a query parameter
      },
      onError: (error) => {
        console.error("Login failed", error);
        setErrorMessage(error?.data?.message ?? "An unexpected error occured");
      },
    }
  );

  // useEffect(() => {
  //   if (user) {
  //     const from = searchParams.get("from") || "/";
  //     router.push(from); //check if there's a query parameter
  //   }
  // }, [user]);

  return (
    <>
      <section className="md:h-screen py-36 flex items-center  justify-center bg-[#3A2D28]/10  bg-[url('/images/hero/bg-shape.png')] bg-center bg-no-repeat bg-cover">
        <div className=" relative">
          <div className="grid grid-cols-1">
            <div className="relative overflow-hidden rounded-md shadow bg-white ">
              <div className="grid md:grid-cols-2 grid-cols-1 items-center">
                <div className="relative hidden md:block md:shrink-0">
                  <Image
                    src="/images/login.jpg"
                    width={0}
                    height={0}
                    sizes="100vw"
                    style={{ width: "100%", height: "auto" }}
                    className="lg:h-full h-full w-full object-cover md:h-[34rem]"
                    alt=""
                  />
                </div>
                
                <div className="p-8 lg:px-20">
                  {/* logo */}
                  <div className="flex justify-center translate-y-9">
                    <Link href="/">
                      <Image
                        src="/assets/logo/CUFFINO.svg"
                        width={0}
                        height={0}
                        className=" h-[30px] w-auto"
                        alt="nkf"
                      />
                    </Link>
                  </div>

                  <div className="lg:py-20 py-8">
                    <Formik
                      initialValues={initialValues}
                      validationSchema={validationSchema}
                      onSubmit={(values) => mutation.mutate(values)}
                    >
                      {(formik) => {
                        return (
                          <Form className="space-y-[20px]">
                            <div>
                              <FormikControl
                                control="input"
                                type="text"
                                label="Username"
                                name="username"
                                placeholder="Please enter your username"
                                className="!min-w-[250px] lg:!min-w-[390px] w-full"
                              />
                            </div>

                            <div>
                              <FormikControl
                                control="input"
                                type="password"
                                label="Password"
                                name="password"
                                placeholder="Please enter your password"
                                className="!min-w-[250px] lg:!min-w-[30px] w-full"
                              />
                            </div>

                            {errorMessage && (
                              <TextError>{errorMessage}</TextError>
                            )}
                            <div className="flex mt-[35px] sharp-sans justify-between items-center">
                              <div className="gap-x-2 flex items-center">
                                <input
                                  type="checkbox"
                                  id="rememberMe"
                                  className="hidden"
                                  name="rememberMe"
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                                  checked={formik.values.rememberMe}
                                />
                                <label
                                  htmlFor="rememberMe"
                                  className={`w-[18px] h-[18px] flex items-center justify-center border border-gray-300 rounded cursor-pointer ${
                                    formik.values.rememberMe
                                      ? "bg-[#A86746] border-0"
                                      : "bg-white"
                                  }`}
                                >
                                  {formik.values.rememberMe && (
                                    <svg
                                      className="w-3 h-3 text-white"
                                      xmlns="http://www.w3.org/2000/svg"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                      strokeWidth={4}
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M5 13l4 4L19 7"
                                      />
                                    </svg>
                                  )}
                                </label>
                                <label
                                  htmlFor="rememberMe"
                                  className="text-[#6b7280] font-[400] text-[15px]"
                                >
                                  Remember Me
                                </label>
                              </div>
                              <Link
                                href={"/auth/forgot-password"}
                                className="text-sm text-primary rounded sharp-sans-bold"
                              >
                                Forgot Password?
                              </Link>
                            </div>

                            <div className="">
                              <Button
                                className="bg-[#A86746] text-white rounded-lg"
                                type="submit"
                                disable={mutation.isLoading || !formik.isValid}
                                loading={mutation.isLoading}
                              >
                                {formik.isSubmitting ? "Sign In" : "Sign In"}
                              </Button>
                            </div>

                            <div className="text-center">
                              <span className="text-slate-400 me-2">
                                Don't have an account ?
                              </span>{" "}
                              <Link
                                href="/signup"
                                className="text-primary font-bold"
                              >
                                Sign Up
                              </Link>
                            </div>
                          </Form>
                        );
                      }}
                    </Formik>
                  </div>

                  {/* <div className="text-center">
                    <p className="mb-0 text-slate-400">
                      © {new Date().getFullYear()} Cufino. Develop with{" "}
                      <i className="mdi mdi-heart text-red-600"></i> by{" "}
                      <Link
                        href="https://shreethemes.in/"
                        target="_blank"
                        className="text-reset"
                      >
                        Shreethemes
                      </Link>
                      .
                    </p>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <Switcher /> */}
      <BackToHome />
    </>
  );
}
