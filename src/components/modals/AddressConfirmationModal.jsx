"use client";

import React, { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import FormikControl from "../formik/formikControl";
import Button from "../button";
import { toast } from "sonner";
import useAuth from "@/core/zustand/auth.store";
import CustomModal from "./index";

const getValidationSchema = (updateAddress) => {
  if (!updateAddress) return Yup.object({});
  return Yup.object({
    address: Yup.string().required("Address is required"),
  });
};

const AddressConfirmationModal = ({ isVisible, onClose, onConfirm }) => {
  const { user } = useAuth();
  const [updateAddress, setUpdateAddress] = useState(false);
  const currentAddress = user?.userDetail?.address || "";

  const initialValues = {
    address: currentAddress,
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      if (updateAddress && values.address !== currentAddress) {
        // Address was updated, pass the new address to onConfirm
        onConfirm(values.address);
      } else {
        // Address is correct, pass null to indicate no update needed
        onConfirm(null);
      }
    } catch (error) {
      toast.error("Failed to process address");
      console.error("Error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <CustomModal
      isVisible={isVisible}
      onClose={onClose}
      // customStyles={{
      //   overflowY: "scroll",
      //   height: "fit-content",
      //   width: "90%",
      //   maxWidth: "800px",
      //   maxHeight: "90vh",
      // }}
    >
      <div className="flex flex-col gap-4 px-4 lg:px-0">
        <h3 className="text-xl lg:text-2xl text-center font-semibold text-primary">
          Confirm Your Address
        </h3>

        <div className="space-y-4">
          <div>
            <p className="text-gray-700 mb-2 font-medium">
              Is this address correct?
            </p>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <p className="text-gray-900">
                {currentAddress || "No address on file"}
              </p>
            </div>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="updateAddress"
              checked={updateAddress}
              onChange={(e) => setUpdateAddress(e.target.checked)}
              className="mr-2 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
            />
            <label
              htmlFor="updateAddress"
              className="text-gray-700 cursor-pointer"
            >
              Update address
            </label>
          </div>

          {updateAddress && (
            <Formik
              initialValues={initialValues}
              validationSchema={getValidationSchema(updateAddress)}
              onSubmit={handleSubmit}
              enableReinitialize
            >
              {(formik) => (
                <Form className="space-y-4">
                  <FormikControl
                    control="input"
                    type="text"
                    label="New Address"
                    name="address"
                    placeholder="Enter your new address"
                    className="w-full"
                  />

                  <div className="flex gap-3 pt-2">
                    {/* <Button
                      type="button"
                      onClick={onClose}
                      className="flex-1 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
                    >
                      Cancel
                    </Button> */}
                    <Button
                      type="submit"
                      className="flex-1 bg-primary text-white rounded-md hover:bg-opacity-90"
                      disable={formik.isSubmitting || !formik.isValid}
                      loading={formik.isSubmitting}
                    >
                      Confirm
                    </Button>
                  </div>
                </Form>
              )}
            </Formik>
          )}

          {!updateAddress && (
            <div className="flex gap-3 pt-2">
              {/* <Button
                type="button"
                onClick={onClose}
                className="flex-1 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
              >
                Cancel
              </Button> */}
              <Button
                type="button"
                onClick={() => onConfirm(null)}
                className="flex-1 bg-primary text-white rounded-md hover:bg-opacity-90"
              >
                Confirm
              </Button>
            </div>
          )}
        </div>
      </div>
    </CustomModal>
  );
};

export default AddressConfirmationModal;
