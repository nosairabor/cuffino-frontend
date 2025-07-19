"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useMutation } from "react-query";

import BackToHome from "@/components/helpers/back-to-home";
// import Switcher from "../../../components/switcher";
import FormikControl from "@/components/formik/formikControl";
import { AuthServices } from "@/services/auth";
import { TextError } from "@/components/utils";
import Button from "@/components/button";
import useAuth from "@/core/zustand/auth.store";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function Signup() {
  const [errorMessage, setErrorMessage] = useState("");

  const { registerEmail, setRegisterEmail } = useAuth();
  const router = useRouter();

  const initialValues = {
    username: "",
    email: "",
    password: "",
    address: "",
    // acceptTerms: false,
  };

  const validationSchema = Yup.object({
    username: Yup.string().required("Please enter your name"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Please enter your email"),
    password: Yup.string()
      .required("Please enter your password")
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*:;'><.,/?}{[\]\-_+=])(?=.{8,})/,
        "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character"
      ),
    address: Yup.string().required("Please enter your address"),

    // acceptTerms: Yup.bool().oneOf(
    //   [true],
    //   "You must accept the terms and conditions"
    // ),
  });

  const mutation = useMutation(
    async (values) => {
      return AuthServices.register_user({ ...values, role: "customer" });
    },
    {
      onSuccess: (data) => {
        setRegisterEmail(data?.data?.data?.email);
        toast.success("Verification code sent to your email");
        router.push("/auth/verify");
      },
      onError: (error) => {
        console.error("Registration failed", error);
        setErrorMessage(
          error.response?.data?.message ?? "An unexpected error occurred"
        );
      },
    }
  );

  return (
    <>
      <section className="md:h-screen py-36 flex items-center  justify-center bg-[#3A2D28]/10  bg-[url('/images/hero/bg-shape.png')] bg-center bg-no-repeat bg-cover">
        <div className=" relative">
          <div className="grid grid-cols-1">
            <div className="relative overflow-hidden rounded-md shadow bg-white ">
              <div className="grid md:grid-cols-2 grid-cols-1 items-center">
                <div className="relative hidden md:block md:shrink-0">
                  <Image
                    src="/images/signup.jpg"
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

                  <div className="lg:py-20 py-8 h-auto">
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
                                placeholder="Harry"
                                className="!min-w-[250px] lg:!min-w-[390px] w-full"
                              />
                            </div>
                            <div>
                              <FormikControl
                                control="input"
                                type="email"
                                label="Email Address"
                                name="email"
                                placeholder="name@example.com"
                                className="!min-w-[250px] lg:!min-w-[390px] w-full"
                              />
                            </div>
                            {/* <div>
                              <FormikControl
                                control="input"
                                type="text"
                                label="Company Name"
                                name="companyName"
                                placeholder="Harry"
                                className="!min-w-[250px] lg:!min-w-[295px] w-full"
                              />
                            </div> */}
                            <div>
                              <FormikControl
                                control="input"
                                type="text"
                                label="Address"
                                name="address"
                                placeholder="Harry"
                                className="!min-w-[250px] lg:!min-w-[390px] w-full"
                              />
                            </div>

                            <div>
                              <FormikControl
                                control="input"
                                type="password"
                                label="Password"
                                name="password"
                                placeholder="Password"
                                className="!min-w-[250px] lg:!min-w-[390px] w-full"
                              />
                            </div>

                            <div className="flex items-center w-full mb-0">
                              <FormikControl
                                control="checkbox"
                                label="I Accept Terms And Condition"
                                name="acceptTerms"
                                className="form-checkbox rounded border-gray-100 dark:border-gray-800 text-orange-500 focus:border-orange-300 focus:ring focus:ring-offset-0 focus:ring-orange-200 focus:ring-opacity-50 me-2"
                              />
                            </div>

                            {errorMessage && (
                              <TextError>{errorMessage}</TextError>
                            )}

                            <div className="">
                              <Button
                                className="bg-[#A86746] text-white rounded-lg"
                                type="submit"
                                disable={mutation.isLoading || !formik.isValid}
                                loading={mutation.isLoading}
                              >
                                {formik.isSubmitting ? "Register" : "Register"}
                              </Button>
                            </div>

                            <div className="text-center">
                              <span className="text-slate-400 me-2">
                                Already have an account ?
                              </span>
                              <Link
                                href="/login"
                                className="text-black  font-bold inline-block"
                              >
                                Sign in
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
      <BackToHome />
      {/* <Switcher /> */}
    </>
  );
}
