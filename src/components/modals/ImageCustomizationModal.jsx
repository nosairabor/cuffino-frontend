"use client";

import React, { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import FormikControl from "../formik/formikControl";
import Button from "../button";
import { toast } from "sonner";
import CustomModal from "./index";
import { ImageServices } from "@/services/images";
import useUtilityII from "@/core/zustand/utilityII";

const imageTypeOptions = [
  { key: "Select image type", value: "", $isDisabled: true },
  { key: "Customization Reference", value: "CUSTOMIZATION_REFERENCE" },
  { key: "Inspiration", value: "INSPIRATION" },
];

const MAX_IMAGES = 5;

const ImageCustomizationModal = ({ isVisible, onClose, onUploaded, currentImageCount = 0 }) => {
  const [isUploading, setIsUploading] = useState(false);
  const { setCustomizationImagesCustom } = useUtilityII();

  // Calculate remaining slots
  const remainingSlots = MAX_IMAGES - currentImageCount;

  const initialValues = {
    files: null,
    imageType: "",
    description: "",
  };

  const validationSchema = Yup.object({
    files: Yup.array()
      .min(1, "Please select at least one image")
      .max(remainingSlots, `You can only upload ${remainingSlots} more image(s)`)
      .test("fileTypes", "Only image files are allowed", (files) => {
        if (!files || files.length === 0) return false;
        return files.every((file) => file && file.type && file.type.startsWith("image/"));
      })
      .required("Please select at least one image"),
    imageType: Yup.string().required("Please select an image type"),
    description: Yup.string().required("Please enter a description"),
  });

  const handleSubmit = async (values, { setSubmitting, resetForm, setFieldError }) => {
    // Check if max image limit is reached
    if (currentImageCount >= MAX_IMAGES) {
      setFieldError("files", `Maximum of ${MAX_IMAGES} images allowed. Please delete an image before uploading a new one.`);
      setSubmitting(false);
      return;
    }

    // Validate files array
    if (!values.files || values.files.length === 0) {
      setFieldError("files", "Please select at least one image");
      setSubmitting(false);
      return;
    }

    // Check if uploading would exceed limit
    if (currentImageCount + values.files.length > MAX_IMAGES) {
      setFieldError("files", `You can only upload ${remainingSlots} more image(s)`);
      setSubmitting(false);
      return;
    }

    setIsUploading(true);
    try {
      // Create FormData for multipart/form-data request with multiple files
      const formData = new FormData();
      
      // Append each file
      values.files.forEach((file) => {
        formData.append("files", file);
      });
      formData.append("imageType", values.imageType);
      formData.append("description", values.description);

      const response = await ImageServices.uploadCustomizationImages(formData);

      // Expected response: { images: [{ imageId, imageUrl, imageType, description }], message }
      const uploadedImages = response?.data?.images || [];
      
      // Process each uploaded image
      const uploadedItems = uploadedImages.map((img) => ({
        imageId: img.imageId,
      }));

      const uploadedItems_ForTheView = uploadedImages.map((img) => ({
        imageId: img.imageId,
        imageUrl: img.imageUrl,
        imageType: img.imageType || values.imageType,
        description: img.description || values.description,
      }));

      // Update store with all uploaded images
      setCustomizationImagesCustom((prev) => [...prev, ...uploadedItems_ForTheView]);
      
      toast.success(response.data.message || `${uploadedImages.length} image(s) uploaded successfully!`);

      // Pass uploaded items back to parent
      if (onUploaded) {
        uploadedItems.forEach((item) => onUploaded(item));
      }

      // Reset form and close modal
      resetForm();
      onClose();
    } catch (error) {
      console.error("Error uploading images:", error);
      toast.error(
        error?.response?.data?.message ||
          "Failed to upload images. Please try again."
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
          Upload reference images to help us customize your order
        </p>
        <p className="text-center text-gray-500 text-xs">
          {currentImageCount} / {MAX_IMAGES} images uploaded
          {remainingSlots > 0 && ` (${remainingSlots} slot${remainingSlots > 1 ? "s" : ""} remaining)`}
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
              {/* Dropzone for multiple images */}
              <div>
                <p className="text-sm md:text-sm pb-2 font-semibold">
                  Upload Images <span className="text-red-600">*</span>
                  <span className="text-gray-400 font-normal ml-1">(up to {remainingSlots})</span>
                </p>
                <FormikControl 
                  control="dropzone" 
                  name="files" 
                  maxFiles={remainingSlots} 
                  multiple={true}
                />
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
                  disable={formik.isSubmitting || isUploading || currentImageCount >= MAX_IMAGES}
                  loading={formik.isSubmitting || isUploading}
                >
                  {currentImageCount >= MAX_IMAGES
                    ? "Limit Reached"
                    : isUploading
                    ? "Uploading..."
                    : `Upload ${formik.values.files?.length > 0 ? `(${formik.values.files.length})` : ""}`}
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
