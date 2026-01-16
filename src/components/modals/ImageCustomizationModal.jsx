"use client";

import React, { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import FormikControl from "../formik/formikControl";
import Button from "../button";
import { toast } from "sonner";
import CustomModal from "./index";
import { ImageServices } from "@/services/images";
import useUtility from "@/core/zustand/utility";
import useUtilityII from "@/core/zustand/utilityII";

const imageTypeOptions = [
  { key: "Select image type", value: "", $isDisabled: true },
  { key: "Customization Reference", value: "CUSTOMIZATION_REFERENCE" },
  { key: "Inspiration", value: "INSPIRATION" },
];

const ImageCustomizationModal = ({ isVisible, onClose, onUploaded }) => {
  const [isUploading, setIsUploading] = useState(false);
  const { customizationImagesCustom, setCustomizationImagesCustom } = useUtilityII();

  const initialValues = {
    file: null,
    imageType: "",
    description: "",
  };

  const validationSchema = Yup.object({
    file: Yup.mixed()
      .required("Please select an image")
      .test("fileType", "Only image files are allowed", (value) => {
        if (!value) return false;
        return value && value.type && value.type.startsWith("image/");
      }),
    imageType: Yup.string().required("Please select an image type"),
    description: Yup.string().required("Please enter a description"),
  });

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    setIsUploading(true);
    try {
      // Validate that image is a File object
      if (!(values.file instanceof File)) {
        toast.error("Please select a valid image file");
        setIsUploading(false);
        setSubmitting(false);
        return;
      }

      // Create FormData for multipart/form-data request
      const formData = new FormData();
      formData.append("file", values.file);
      formData.append("imageType", values.imageType);
      formData.append("description", values.description);

      const response = await ImageServices.uploadCustomizationImage(formData);

      // Expected response: { imageUrl, imageType, description, message }
      const uploadedItem = {
        imageId: response?.data.imageId,
        // imageUrl: response.data.imageUrl,
        // imageType: response.data.imageType || values.imageType,
        // description: response.data.description || values.description,
      };
      const uploadedItem_ForTheView_CustomizationsModal = {
        imageId: response?.data.imageId,
        imageUrl: response.data.imageUrl,
        imageType: response.data.imageType || values.imageType,
        description: response.data.description || values.description,
      };
      setCustomizationImagesCustom((prev) => [...prev, uploadedItem_ForTheView_CustomizationsModal]);
      toast.success(response.data.message || "Image uploaded successfully!");

      // Pass uploaded item back to parent
      if (onUploaded) {
        onUploaded(uploadedItem);
      }

      // Reset form and close modal
      resetForm();
      onClose();
    } catch (error) {
      console.error("Error uploading image:", error);
      toast.error(
        error?.response?.data?.message ||
          "Failed to upload image. Please try again."
      );
    } finally {
      setIsUploading(false);
      setSubmitting(false);
    }
  };

  return (
    <CustomModal isVisible={isVisible} onClose={onClose} classProp="!h-full">
      <div className="flex flex-col gap-4 px-4 lg:px-6">
        <h3 className="text-xl lg:text-2xl text-center uppercase font-bold tracking-wider text-primary">
          Add Image Customization
        </h3>
        <p className="text-center text-gray-600 text-sm">
          Upload a reference image to help us customize your order
        </p>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          validateOnChange={false}
          validateOnBlur={false}
        >
          {(formik) => (
            <Form className="space-y-5">
              {/* Dropzone for image */}
              <div>
                <p className="text-sm md:text-sm pb-2 font-semibold">
                  Upload Image <span className="text-red-600">*</span>
                </p>
                <FormikControl control="dropzone" name="file" maxFiles={1} />
              </div>

              {/* Image Type Select */}
              <div>
                <p className="text-sm md:text-sm pb-1 font-semibold">
                  Image Type <span className="text-red-600">*</span>
                </p>
                <FormikControl
                  control="select"
                  name="imageType"
                  options={imageTypeOptions}
                  className="w-full"
                />
              </div>

              {/* Description Textarea */}
              <div>
                <p className="text-sm md:text-sm pb-1 font-semibold">
                  Description <span className="text-red-600">*</span>
                </p>
                <FormikControl
                  control="textarea"
                  name="description"
                  placeholder="Describe what you want (e.g., 'I want this exact color' or 'Use this as inspiration for the pattern')"
                  rows={4}
                  className="w-full"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <Button
                  type="button"
                  className="bg-gray-200 text-gray-700 rounded-md flex-1"
                  onClick={() => {
                    formik.resetForm();
                    onClose();
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-primary text-white rounded-md flex-1"
                  disable={formik.isSubmitting || isUploading}
                  loading={formik.isSubmitting || isUploading}
                >
                  {isUploading ? "Uploading..." : "Upload"}
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </CustomModal>
  );
};

export default ImageCustomizationModal;
