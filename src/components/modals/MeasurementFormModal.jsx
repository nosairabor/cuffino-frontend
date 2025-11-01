"use client";

import React from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import Modal from "./index";
import FormikControl from "../formik/formikControl";
import Button from "../button";
import { TextError } from "../utils";
import useCart from "@/core/zustand/cart.store";
import { toast } from "sonner";
import useAuth from "@/core/zustand/auth.store";
import { CartServices } from "@/services/cart";

const MeasurementFormModal = ({
  isVisible,
  onClose,
  productId,
  productPrice,
  productName,
  productImage,
  quantity,
  onMeasurementComplete,
}) => {
  const { addMeasurementItem } = useCart();
  const { user } = useAuth();

  const initialValues = {
    bust: "",
    waist: "",
    hips: "",
    shoulderWidth: "",
    armLength: "",
    legLength: "",
    neck: "",
    sleeveLength: "",
    inseam: "",
    thigh: "",
    calf: "",
    additionalNotes: "",
    additionalProp1: "",
    additionalProp2: "",
    additionalProp3: "",
    measurementProfileId: 0,
    customizations: [],
  };

  const validationSchema = Yup.object({
    bust: Yup.number()
      .min(0, "Bust measurement must be positive")
      .required("Bust measurement is required"),
    waist: Yup.number()
      .min(0, "Waist measurement must be positive")
      .required("Waist measurement is required"),
    hips: Yup.number()
      .min(0, "Hips measurement must be positive")
      .required("Hips measurement is required"),
    shoulderWidth: Yup.number()
      .min(0, "Shoulder width must be positive")
      .required("Shoulder width is required"),
    armLength: Yup.number()
      .min(0, "Arm length must be positive")
      .required("Arm length is required"),
    legLength: Yup.number()
      .min(0, "Leg length must be positive")
      .required("Leg length is required"),
    neck: Yup.number()
      .min(0, "Neck measurement must be positive")
      .required("Neck measurement is required"),
    sleeveLength: Yup.number()
      .min(0, "Sleeve length must be positive")
      .required("Sleeve length is required"),
    inseam: Yup.number()
      .min(0, "Inseam must be positive")
      .required("Inseam is required"),
    thigh: Yup.number()
      .min(0, "Thigh measurement must be positive")
      .required("Thigh measurement is required"),
    calf: Yup.number()
      .min(0, "Calf measurement must be positive")
      .required("Calf measurement is required"),
    additionalNotes: Yup.string(),
    additionalProp1: Yup.string(),
    additionalProp2: Yup.string(),
    additionalProp3: Yup.string(),
  });

  const onSubmit = async (values, { setSubmitting }) => {
    try {
      if (!user?.userId) {
        toast.error("Please login to add item to cart");
        return;
      }
      const measurementData = {
        productId: parseInt(productId),
        quantity: quantity,
        // price: productPrice,
        // UI display properties (not sent in API payload)
        // productName: productName,
        // productImage: productImage,
        measurement: {
          bust: parseFloat(values.bust) || 0,
          waist: parseFloat(values.waist) || 0,
          hips: parseFloat(values.hips) || 0,
          shoulderWidth: parseFloat(values.shoulderWidth) || 0,
          armLength: parseFloat(values.armLength) || 0,
          legLength: parseFloat(values.legLength) || 0,
          neck: parseFloat(values.neck) || 0,
          sleeveLength: parseFloat(values.sleeveLength) || 0,
          inseam: parseFloat(values.inseam) || 0,
          thigh: parseFloat(values.thigh) || 0,
          calf: parseFloat(values.calf) || 0,
          additionalNotes: values.additionalNotes || "",
          customFields: {
            additionalProp1: values.additionalProp1 || "",
            additionalProp2: values.additionalProp2 || "",
            additionalProp3: values.additionalProp3 || "",
          },
        },
        measurementId: values.measurementProfileId || 0,
        customizations: values.customizations || [],
      };
      const response = await CartServices.addToCart(
        measurementData,
        user?.userId
      );

      console.log("Adding measurement data:", measurementData);
      // addMeasurementItem(measurementData);
      toast.success("Item with measurements added to cart!");

      // Notify parent component that measurement is complete
      if (onMeasurementComplete) {
        onMeasurementComplete();
      }

      onClose();
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to add item to cart"
      );
      console.error("Error adding to cart:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isVisible={isVisible}
      onClose={onClose}
      customStyles={{
        overflowY: "scroll",
        height: "fit-content",
        width: "90%",
        maxWidth: "800px",
        maxHeight: "90vh",
      }}
    >
      <div className="flex flex-col gap-4 px-4 lg:px-0">
        <h3 className="text-xl lg:text-2xl text-center uppercase font-bold tracking-wider">
          Size Form
        </h3>

        <div className="mt-2 lg:px-3">
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
            validateOnChange={false}
            validateOnBlur={false}
          >
            {(formik) => {
              return (
                <Form className="space-y-[20px]">
                  {/* Body Measurements */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-x-8">
                    <div className="">
                      <p className="text-sm md:text-sm pb-1 font-semibold">
                        Bust (inches) <span className="text-red-600">*</span>
                      </p>
                      <FormikControl
                        control="input"
                        type="number"
                        label=""
                        name="bust"
                        placeholder="Enter bust measurement"
                        className="w-full"
                        step="0.1"
                      />
                    </div>

                    <div className="">
                      <p className="text-sm md:text-sm pb-1 font-semibold">
                        Waist (inches) <span className="text-red-600">*</span>
                      </p>
                      <FormikControl
                        control="input"
                        type="number"
                        label=""
                        name="waist"
                        placeholder="Enter waist measurement"
                        className="w-full"
                        step="0.1"
                      />
                    </div>

                    <div className="">
                      <p className="text-sm md:text-sm pb-1 font-semibold">
                        Hips (inches) <span className="text-red-600">*</span>
                      </p>
                      <FormikControl
                        control="input"
                        type="number"
                        label=""
                        name="hips"
                        placeholder="Enter hips measurement"
                        className="w-full"
                        step="0.1"
                      />
                    </div>

                    <div className="">
                      <p className="text-sm md:text-sm pb-1 font-semibold">
                        Shoulder Width (inches){" "}
                        <span className="text-red-600">*</span>
                      </p>
                      <FormikControl
                        control="input"
                        type="number"
                        label=""
                        name="shoulderWidth"
                        placeholder="Enter shoulder width"
                        className="w-full"
                        step="0.1"
                      />
                    </div>

                    <div className="">
                      <p className="text-sm md:text-sm pb-1 font-semibold">
                        Arm Length (inches){" "}
                        <span className="text-red-600">*</span>
                      </p>
                      <FormikControl
                        control="input"
                        type="number"
                        label=""
                        name="armLength"
                        placeholder="Enter arm length"
                        className="w-full"
                        step="0.1"
                      />
                    </div>

                    <div className="">
                      <p className="text-sm md:text-sm pb-1 font-semibold">
                        Leg Length (inches){" "}
                        <span className="text-red-600">*</span>
                      </p>
                      <FormikControl
                        control="input"
                        type="number"
                        label=""
                        name="legLength"
                        placeholder="Enter leg length"
                        className="w-full"
                        step="0.1"
                      />
                    </div>

                    <div className="">
                      <p className="text-sm md:text-sm pb-1 font-semibold">
                        Neck (inches) <span className="text-red-600">*</span>
                      </p>
                      <FormikControl
                        control="input"
                        type="number"
                        label=""
                        name="neck"
                        placeholder="Enter neck measurement"
                        className="w-full"
                        step="0.1"
                      />
                    </div>

                    <div className="">
                      <p className="text-sm md:text-sm pb-1 font-semibold">
                        Sleeve Length (inches){" "}
                        <span className="text-red-600">*</span>
                      </p>
                      <FormikControl
                        control="input"
                        type="number"
                        label=""
                        name="sleeveLength"
                        placeholder="Enter sleeve length"
                        className="w-full"
                        step="0.1"
                      />
                    </div>

                    <div className="">
                      <p className="text-sm md:text-sm pb-1 font-semibold">
                        Inseam (inches) <span className="text-red-600">*</span>
                      </p>
                      <FormikControl
                        control="input"
                        type="number"
                        label=""
                        name="inseam"
                        placeholder="Enter inseam"
                        className="w-full"
                        step="0.1"
                      />
                    </div>

                    <div className="">
                      <p className="text-sm md:text-sm pb-1 font-semibold">
                        Thigh (inches) <span className="text-red-600">*</span>
                      </p>
                      <FormikControl
                        control="input"
                        type="number"
                        label=""
                        name="thigh"
                        placeholder="Enter thigh measurement"
                        className="w-full"
                        step="0.1"
                      />
                    </div>

                    <div className="">
                      <p className="text-sm md:text-sm pb-1 font-semibold">
                        Calf (inches) <span className="text-red-600">*</span>
                      </p>
                      <FormikControl
                        control="input"
                        type="number"
                        label=""
                        name="calf"
                        placeholder="Enter calf measurement"
                        className="w-full"
                        step="0.1"
                      />
                    </div>
                  </div>

                  {/* Additional Notes */}
                  <FormikControl
                    control="input"
                    type="text"
                    label="Additional Notes"
                    name="additionalNotes"
                    placeholder="Any additional notes or special requirements"
                    className="w-full"
                  />

                  {/* Custom Fields */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold">Custom Fields</h4>
                    <FormikControl
                      control="input"
                      type="text"
                      label="Additional Property 1"
                      name="additionalProp1"
                      placeholder="Enter custom field 1"
                      className="w-full"
                    />
                    <FormikControl
                      control="input"
                      type="text"
                      label="Additional Property 2"
                      name="additionalProp2"
                      placeholder="Enter custom field 2"
                      className="w-full"
                    />
                    <FormikControl
                      control="input"
                      type="text"
                      label="Additional Property 3"
                      name="additionalProp3"
                      placeholder="Enter custom field 3"
                      className="w-full"
                    />
                  </div>

                  <div className="pt-2">
                    <Button
                      className="bg-primary text-white w-full rounded-md"
                      type="submit"
                      disable={formik.isSubmitting}
                      loading={formik.isSubmitting || formik.isLoading}
                    >
                      {formik.isSubmitting ? "Saving..." : "Save"}
                    </Button>
                  </div>
                </Form>
              );
            }}
          </Formik>
        </div>
      </div>
    </Modal>
  );
};

export default MeasurementFormModal;
