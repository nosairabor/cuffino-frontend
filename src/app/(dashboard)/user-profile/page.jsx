"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import DesktopNavbar from "@/components/navbars/desktopNavbar";
import MobileNavbar from "@/components/navbars/mobileNavabr";
import { IoChevronBack, IoAddCircleOutline } from "react-icons/io5";
import { FiUser } from "react-icons/fi";
import Usertab from "@/components/reusables/user-tab";
import FormikControl from "@/components/formik/formikControl";
import Button from "@/components/button";
import { toast } from "sonner";

const validationSchema = Yup.object({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  address: Yup.string().required("Address is required"),
  burst: Yup.string().required("Burst measurement is required"),
  shoulderLength: Yup.string().required("Shoulder length is required"),
  sleeveLength: Yup.string().required("Sleeve/Arm length is required"),
  waist: Yup.string().required("Waist measurement is required"),
  hip: Yup.string().required("Hip measurement is required"),
  thighWidth: Yup.string().required("Thigh width is required"),
  gownLength: Yup.string().required("Gown length is required"),
  trouserLength: Yup.string().required("Trouser length is required"),
});

export default function UserProfile() {
  const [profileImage, setProfileImage] = useState(null);
  const [showAdditionalField, setShowAdditionalField] = useState(false);
  const [showNoteForTailor, setShowNoteForTailor] = useState(false);
  const [useAsDefault, setUseAsDefault] = useState(false);

  const initialValues = {
    firstName: "",
    lastName: "",
    address: "",
    burst: "",
    shoulderLength: "",
    sleeveLength: "",
    waist: "",
    hip: "",
    thighWidth: "",
    gownLength: "",
    trouserLength: "",
    preferences: "",
    additionalField: "",
    noteForTailor: "",
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      console.log("Form values:", values);
      console.log("Use as default:", useAsDefault);
      // Add your API call here
      toast.success("Profile updated successfully!");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to update profile");
    } finally {
      setSubmitting(false);
    }
  };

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
          <p>Profile</p>
        </Link>
      </div>

      <section className="relative lg:pb-24 pb-16">
        <div className="px-4 md:px-[120px] relative pt-[40px] md:pt-[70px]">
          <div className="md:flex md:gap-x-12">
            <Usertab />

            <div className="lg:w-3/4 md:w-2/3 md:px-3 mt-6 md:mt-0">
              {/* Profile Picture Section */}
              <div className="flex flex-col items-center mb-8">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full border-4 border-primary overflow-hidden bg-gray-100 flex items-center justify-center">
                    {profileImage ? (
                      <img
                        src={profileImage}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <FiUser size={64} className="text-gray-400" />
                    )}
                  </div>
                  <label
                    htmlFor="profileImageUpload"
                    className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full cursor-pointer hover:bg-primary/90 transition"
                  >
                    <IoAddCircleOutline size={24} />
                  </label>
                  <input
                    id="profileImageUpload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>
                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-500">Ms. Oyinda</p>
                  <p className="text-sm text-gray-500">oyinda000@gmail.com</p>
                  <p className="text-sm text-gray-500">+44 000 0000</p>
                  <p className="text-sm text-gray-500">Texas, USA</p>
                </div>
              </div>

              {/* Form Section */}
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {(formik) => (
                  <Form className="space-y-6">
                    {/* Basic Info Section */}
                    <div className="bg-white shadow rounded-lg p-6">
                      <h2 className="text-xl font-semibold mb-6 text-primary">
                        Basic Info
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormikControl
                          control="input"
                          type="text"
                          label="First Name"
                          name="firstName"
                          placeholder="Oyinda"
                          required
                          className="w-full"
                        />
                        <FormikControl
                          control="input"
                          type="text"
                          label="Last Name"
                          name="lastName"
                          placeholder="Cole"
                          required
                          className="w-full"
                        />
                      </div>
                      <div className="mt-6">
                        <FormikControl
                          control="input"
                          type="text"
                          label="Address"
                          name="address"
                          placeholder="Texas, USA"
                          required
                          className="w-full"
                        />
                      </div>
                    </div>

                    {/* Input Measurement Section */}
                    <div className="bg-white shadow rounded-lg p-6">
                      <h2 className="text-xl font-semibold mb-2 text-primary">
                        Input Measurement
                      </h2>
                      <p className="text-sm text-gray-500 mb-6">
                        To ensure proper fitting, please enter accurate body
                        measurement in "inches"
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormikControl
                          control="input"
                          type="text"
                          label="Burst"
                          name="burst"
                          placeholder=""
                          required
                          className="w-full"
                        />
                        <FormikControl
                          control="input"
                          type="text"
                          label="Shoulder length (Back)"
                          name="shoulderLength"
                          placeholder=""
                          required
                          className="w-full"
                        />
                        <FormikControl
                          control="input"
                          type="text"
                          label="Sleeve/ Arm length"
                          name="sleeveLength"
                          placeholder=""
                          required
                          className="w-full"
                        />
                        <FormikControl
                          control="input"
                          type="text"
                          label="Waist"
                          name="waist"
                          placeholder=""
                          required
                          className="w-full"
                        />
                        <FormikControl
                          control="input"
                          type="text"
                          label="Hip"
                          name="hip"
                          placeholder=""
                          required
                          className="w-full"
                        />
                        <FormikControl
                          control="input"
                          type="text"
                          label="Thigh width"
                          name="thighWidth"
                          placeholder=""
                          required
                          className="w-full"
                        />
                        <FormikControl
                          control="input"
                          type="text"
                          label="Gown length"
                          name="gownLength"
                          placeholder=""
                          required
                          className="w-full"
                        />
                        <FormikControl
                          control="input"
                          type="text"
                          label="Trouser length"
                          name="trouserLength"
                          placeholder=""
                          required
                          className="w-full"
                        />
                      </div>

                      <div className="mt-6">
                        <label className="text-[14px] font-[600] mb-1 block">
                          Any Preferences:
                        </label>
                        <FormikControl
                          control="input"
                          type="text"
                          name="preferences"
                          placeholder=""
                          className="w-full"
                        />
                      </div>
                    </div>

                    {/* Additional Field Section */}
                    <div className="bg-white shadow rounded-lg p-6">
                      <button
                        type="button"
                        onClick={() =>
                          setShowAdditionalField(!showAdditionalField)
                        }
                        className="flex items-center justify-between w-full text-left"
                      >
                        <span className="text-lg font-medium text-primary">
                          Additional field
                        </span>
                        <IoAddCircleOutline
                          size={24}
                          className={`text-primary transition-transform ${
                            showAdditionalField ? "rotate-45" : ""
                          }`}
                        />
                      </button>
                      {showAdditionalField && (
                        <div className="mt-4">
                          <FormikControl
                            control="input"
                            type="text"
                            name="additionalField"
                            placeholder="Enter additional information"
                            className="w-full"
                          />
                        </div>
                      )}
                    </div>

                    {/* Note for Tailor Section */}
                    <div className="bg-white shadow rounded-lg p-6">
                      <button
                        type="button"
                        onClick={() => setShowNoteForTailor(!showNoteForTailor)}
                        className="flex items-center justify-between w-full text-left"
                      >
                        <span className="text-lg font-medium text-primary">
                          Note for Tailor
                        </span>
                        <IoAddCircleOutline
                          size={24}
                          className={`text-primary transition-transform ${
                            showNoteForTailor ? "rotate-45" : ""
                          }`}
                        />
                      </button>
                      {showNoteForTailor && (
                        <div className="mt-4">
                          <FormikControl
                            control="input"
                            type="text"
                            name="noteForTailor"
                            placeholder="Enter any special instructions for the tailor"
                            className="w-full"
                          />
                        </div>
                      )}
                    </div>

                    {/* Use as Default Checkbox */}
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id="useAsDefault"
                        checked={useAsDefault}
                        onChange={(e) => setUseAsDefault(e.target.checked)}
                        className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer"
                      />
                      <label
                        htmlFor="useAsDefault"
                        className="text-base cursor-pointer"
                      >
                        Use as default measurement
                      </label>
                    </div>

                    {/* Save Button */}
                    <div className="pt-4">
                      <Button
                        type="submit"
                        className="bg-primary text-white rounded-lg !text-base w-full md:w-auto md:px-20"
                        disable={formik.isSubmitting || !formik.isValid}
                        loading={formik.isSubmitting}
                      >
                        Save
                      </Button>
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
