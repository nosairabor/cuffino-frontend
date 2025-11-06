"use client";

import React from "react";
import { Form, Formik } from "formik";
import Button from "@/components/button";
import { AuthServices } from "@/services/auth";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import * as Yup from "yup";
import FormikControl from "@/components/formik/formikControl";

export default function UserSetting() {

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
    <>
      <div className="p-6 rounded-md shadow bg-white">
        <h5 className="text-lg font-semibold mb-4">Change password :</h5>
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
                    placeholder="Enter your email"
                    className="!w-full"
                  />
                  <FormikControl
                    control="input"
                    type="password"
                    label="Old password"
                    name="oldPassword"
                    placeholder="Enter old password"
                    className="!w-full"
                  />
                  <FormikControl
                    control="input"
                    type="password"
                    label="New password"
                    name="newPassword"
                    placeholder="Enter new password"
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
      </div>
    </>
  );
}
