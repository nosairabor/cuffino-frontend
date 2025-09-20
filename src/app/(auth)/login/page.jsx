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
import { useMutation } from "@tanstack/react-query";
import * as Yup from "yup";
import Button from "@/components/button";
import { useRouter } from "next/navigation";
import useAuth from "@/core/zustand/auth.store";
import { useSearchParams } from "next/navigation";
import { Playfair_Display } from "next/font/google";

const playFair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair_display",
});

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

  const mutation = useMutation({
    mutationFn: async (values) => {
      return AuthServices.login_user({
        username: values.username,
        password: values.password,
      });
    },
    onSuccess: (data) => {
      localStorage.setItem("token", data?.data?.token);
      localStorage.setItem("userId", data?.data?.user?.userId)
      useAuth.getState().setUser(data?.data?.user);

      const from = searchParams.get("from") || "/";
      router.push(from);
    },
    onError: (error) => {
      console.error("Login failed", error);
      setErrorMessage(error?.data?.message ?? "An unexpected error occurred");
    },
  });

  // useEffect(() => {
  //   if (user) {
  //     const from = searchParams.get("from") || "/";
  //     router.push(from); //check if there's a query parameter
  //   }
  // }, [user]);

  return (
    <>
      <section className="md:h-screen py-36 flex items-center  justify-center bg-[#3A2D28]/10 h-screen bg-center bg-no-repeat bg-cover">
        <div className="relative overflow-hidden rounded-md shadow bg-white w-full md:w-fit mx-6 md:mx-0">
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
              <div
                className={`${playFair.className} flex items-center justify-center translate-y-2 lg:translate-y-10`}
              >
                <p className="uppercase text-2xl lg:text-3xl font-medium">
                  <Link href="/">
                    CUFFINO
                  </Link>
                  
                </p>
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

                        {errorMessage && <TextError>{errorMessage}</TextError>}
                        <div className="flex !pt-1 md:!pt-0 sharp-sans justify-between items-center">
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
                              className={`w-[15px] h-[15px] lg:w-[18px] lg:h-[18px] flex items-center justify-center border border-gray-300 rounded cursor-pointer ${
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
                              className="text-[#6b7280] font-[400] text-sm lg:text-base"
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
                          <span className="text-slate-400 me-2 text-sm lg:text-base">
                            Don't have an account ?
                          </span>
                          <Link
                            href="/signup"
                            className="text-primary font-medium md:font-bold text-sm lg:text-base"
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
      </section>
      {/* <Switcher /> */}
      <BackToHome />
    </>
  );
}
