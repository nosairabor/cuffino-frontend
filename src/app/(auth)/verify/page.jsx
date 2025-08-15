"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useMutation } from "@tanstack/react-query";
import BackToHome from "@/components/helpers/back-to-home";
// import Switcher from "../../../components/switcher";
import FormikControl from "@/components/formik/formikControl";
import { AuthServices } from "@/services/auth";
import { TextError } from "@/components/utils";
import Button from "@/components/button";
import OTPInput from "react-otp-input";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import useAuth from "@/core/zustand/auth.store";
import { Playfair_Display } from "next/font/google";


const playFair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair_display",
});


export default function VerifyUser() {
  const [errorMessage, setErrorMessage] = useState("");
  const [otp, setOtp] = useState("");
  const [isWrongOtp, setIsWrongOtp] = useState(false);

  const { registerEmail, setRegisterEmail } = useAuth();
  const router = useRouter();

  const isOtpEmpty = otp.trim().length !== 6;

  const mutation = useMutation({
    mutationFn: async () => {
      return AuthServices.verify_user({ email: registerEmail, code: otp });
    },
    onSuccess: (data) => {
      setIsWrongOtp(false);
      toast.success("Verification Success, Please login");
      router.push("/auth/login");
    },
    onError: (error) => {
      setIsWrongOtp(true);
      setErrorMessage(
        error.response?.data?.message ?? "An unexpected error occurred"
      );
      toast.error(
        error.response?.data?.message ?? "An unexpected error occurred"
      );
    },
  });

  return (
    <>
      <section className="md:h-screen py-36 flex items-center  justify-center bg-[#3A2D28]/10 bg-center bg-no-repeat bg-cover h-screen">
        <div className="relative overflow-hidden rounded-md shadow bg-white w-full md:w-fit mx-6 md:mx-12 lg:mx-0">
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

              <div className="lg:py-20 py-10 md:py-8 h-auto">
                <div className="lg:-pb-5 flex justify-center px-3 md:px-0">
                  <OTPInput
                    value={otp}
                    onChange={setOtp}
                    numInputs={6}
                    shouldAutoFocus={true}
                    placeholder=""
                    containerStyle="items-center justify-evenly space-x-3 lg:!min-w-[350px]"
                    renderInput={(props) => (
                      <input
                        {...props}
                        className={`${
                          isWrongOtp
                            ? "border-red-500 transition ease-in-out duration-150 animate-shake rounded-[10px] text-base text-[#000000]  border focus:outline-none font-medium focus:shadow-[0_0_3px_#0066FF] !w-full !max-w-[40px] h-[38px] lg:h-[45px] "
                            : "border-[#E6ECF7] rounded-[10px] text-base text-black bg-placeholder border focus:outline-none font-medium !w-full !max-w-[40px] h-[38px] lg:h-[45px] focus:shadow-[0_0_3px_#0066FF] "
                        }`}
                      />
                    )}
                  />
                </div>
              </div>
              <div className="flex justify-center items-center text-center pb-1">
                    {errorMessage && <TextError>{errorMessage}</TextError>}
              </div>
              
              <div>
                <div className="mb-3 flex justify-center text-sm md:text-base">
                  <p className=" ">
                    Didn't get the OTP ?{" "}
                    <span
                      //   onClick={resendOtp}
                      className="text-orange-500 cursor-pointer"
                    >
                      Resend OTP
                    </span>
                  </p>
                </div>
              </div>
              <div className="mb-3">
                <Button
                  className="bg-[#A86746] text-white rounded-md"
                  type="submit"
                  disable={isOtpEmpty || mutation.isLoading}
                  loading={mutation.isLoading}
                  onClick={mutation.mutate}
                >
                  Verify &amp; Proceed
                </Button>
              </div>

              {/* <div className="flex justify-center items-stretch">
                    <p className="mb-0 text-slate-400 self-end">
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
      <BackToHome />
      {/* <Switcher /> */}
    </>
  );
}
