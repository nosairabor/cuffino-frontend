"use client";

import React, { useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { FiUser, FiPhone } from "react-icons/fi";
import { IoAddCircleOutline } from "react-icons/io5";
import FormikControl from "@/components/formik/formikControl";
import Button from "@/components/button";
import { toast } from "sonner";
import useAuth from "@/core/zustand/auth.store";
import { UserServices } from "@/services/user";
import { useMutation } from "@tanstack/react-query";

const validationSchema = Yup.object({
  username: Yup.string().required("Username is required"),
  address: Yup.string().required("Address is required"),
  phoneNumber: Yup.string(),
});

export default function UserProfile() {
  const [profileImage, setProfileImage] = useState(null);
  const { user, setUser } = useAuth();

  const initialValues = {
    username: user?.username || "",
    address: user?.userDetail?.address || "",
    phoneNumber: user?.userDetail?.phoneNumber || "",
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

  const updateMutation = useMutation({
    mutationFn: async (payload) => {
      const response = await UserServices.updateUser(payload, user?.userId);
      return response?.data;
    },
    onSuccess: (data) => {
      // Update user in Zustand store with the response data
      if (data) {
        setUser(data);
      }
      toast.success("Profile updated successfully!");
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Failed to update profile");
    },
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const payload = {
        username: values.username,
        address: values.address,
        phoneNumber: values.phoneNumber || null,
      };

      await updateMutation.mutateAsync(payload);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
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
          <p className="text-sm text-gray-500">{user?.username || ""}</p>
          <p className="text-sm text-gray-500">{user?.email || ""}</p>
          <p className="text-sm text-gray-500">
            {user?.userDetail?.phoneNumber || "No phone number"}
          </p>
          <p className="text-sm text-gray-500">
            {user?.userDetail?.address || "No address"}
          </p>
        </div>
      </div>

      {/* Form Section */}
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {(formik) => (
          <Form className="space-y-6">
            {/* Basic Info Section */}
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-6 text-primary">
                Basic Info
              </h2>
              <div className="grid grid-cols-1 gap-6">
                <FormikControl
                  control="input"
                  type="text"
                  label="Username"
                  name="username"
                  placeholder="Enter username"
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
                  placeholder="Enter your address"
                  required
                  className="w-full"
                />
              </div>
              <div className="mt-6">
                <label className="form-label font-medium">Phone No. :</label>
                <div className="form-icon relative mt-2">
                  <FiPhone className="w-4 h-4 absolute top-3 start-4"></FiPhone>
                  <Field
                    name="phoneNumber"
                    id="phoneNumber"
                    type="text"
                    className="ps-12 w-full py-2 px-3 h-10 bg-transparent bg-white text-gray-900 rounded outline-none border border-gray-300 focus:ring-0"
                    placeholder="Phone :"
                  />
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-4">
              <Button
                type="submit"
                className="bg-primary text-white rounded-lg !text-base w-full md:w-auto md:px-20"
                disable={
                  formik.isSubmitting ||
                  !formik.isValid ||
                  updateMutation.isLoading
                }
                loading={formik.isSubmitting || updateMutation.isLoading}
              >
                Save
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
}
