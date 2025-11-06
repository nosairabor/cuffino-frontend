"use client";

import React, { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { IoAddCircleOutline } from "react-icons/io5";
import { FiTrash2 } from "react-icons/fi";
import FormikControl from "@/components/formik/formikControl";
import Button from "@/components/button";
import { toast } from "sonner";
import useAuth from "@/core/zustand/auth.store";
import { UserServices } from "@/services/user";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const validationSchema = Yup.object({
  profileName: Yup.string().required("Measurement name is required"),
  bust: Yup.string().required("Bust measurement is required"),
  waist: Yup.string().required("Waist measurement is required"),
  hips: Yup.string().required("Hips measurement is required"),
  shoulderWidth: Yup.string().required("Shoulder width is required"),
  armLength: Yup.string().required("Arm length is required"),
  legLength: Yup.string().required("Leg length is required"),
  neck: Yup.string().required("Neck measurement is required"),
  sleeveLength: Yup.string().required("Sleeve length is required"),
  inseam: Yup.string().required("Inseam measurement is required"),
  thigh: Yup.string().required("Thigh measurement is required"),
  calf: Yup.string().required("Calf measurement is required"),
});

export default function UserMeasurement() {
  const { user } = useAuth();
  const [showAdditionalField, setShowAdditionalField] = useState(false);
  const [showNoteForTailor, setShowNoteForTailor] = useState(false);
  const queryClient = useQueryClient();

  // Fetch measurements
  const { data: measurements, isLoading } = useQuery({
    queryKey: ["userMeasurements", user?.userId],
    queryFn: () => UserServices.getUserMeasurements(user?.userId),
    enabled: !!user?.userId,
  });

  // Add measurement mutation
  const addMutation = useMutation({
    mutationFn: (payload) => UserServices.addUserMeasurements(payload),
    onSuccess: () => {
      queryClient.invalidateQueries(["userMeasurements", user?.userId]);
      toast.success("Measurement added successfully!");
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "Failed to add measurement"
      );
    },
  });

  // Delete measurement mutation
  const deleteMutation = useMutation({
    mutationFn: (id) => UserServices.deleteUserMeasurements(id),
    onSuccess: () => {
      queryClient.invalidateQueries(["userMeasurements", user?.userId]);
      toast.success("Measurement deleted successfully!");
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "Failed to delete measurement"
      );
    },
  });

  const initialValues = {
    profileName: "",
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
    preferences: "",
    additionalField: "",
  };

  const handleSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      // Build customFields object from additional fields
      const customFields = {};
      if (values.preferences) {
        customFields.preferences = values.preferences;
      }
      if (values.additionalField) {
        customFields.additionalField = values.additionalField;
      }

      const payload = {
        userId: user?.userId,
        profileName: values.profileName,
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
        customFields: Object.keys(customFields).length > 0 ? customFields : {},
      };

      await addMutation.mutateAsync(payload);
      resetForm();
      setShowAdditionalField(false);
      setShowNoteForTailor(false);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = (profileId) => {
    if (window.confirm("Are you sure you want to delete this measurement?")) {
      deleteMutation.mutate(profileId);
    }
  };

  const measurementsList = measurements?.data || [];

  return (
    <>
      {/* Add New Measurement Form */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-6 text-primary">
          Add New Measurement
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          To ensure proper fitting, please enter accurate body measurement in
          "inches"
        </p>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {(formik) => (
            <Form className="space-y-6">
              <div className="mb-6">
                <FormikControl
                  control="input"
                  type="text"
                  label="Measurement Name"
                  name="profileName"
                  placeholder="Enter measurement name (e.g., Default, Summer 2024)"
                  required
                  className="w-full"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormikControl
                  control="input"
                  type="text"
                  label="Bust"
                  name="bust"
                  placeholder="Enter bust measurement"
                  required
                  className="w-full"
                />
                <FormikControl
                  control="input"
                  type="text"
                  label="Waist"
                  name="waist"
                  placeholder="Enter waist measurement"
                  required
                  className="w-full"
                />
                <FormikControl
                  control="input"
                  type="text"
                  label="Hips"
                  name="hips"
                  placeholder="Enter hips measurement"
                  required
                  className="w-full"
                />
                <FormikControl
                  control="input"
                  type="text"
                  label="Shoulder Width"
                  name="shoulderWidth"
                  placeholder="Enter shoulder width"
                  required
                  className="w-full"
                />
                <FormikControl
                  control="input"
                  type="text"
                  label="Arm Length"
                  name="armLength"
                  placeholder="Enter arm length"
                  required
                  className="w-full"
                />
                <FormikControl
                  control="input"
                  type="text"
                  label="Leg Length"
                  name="legLength"
                  placeholder="Enter leg length"
                  required
                  className="w-full"
                />
                <FormikControl
                  control="input"
                  type="text"
                  label="Neck"
                  name="neck"
                  placeholder="Enter neck measurement"
                  required
                  className="w-full"
                />
                <FormikControl
                  control="input"
                  type="text"
                  label="Sleeve Length"
                  name="sleeveLength"
                  placeholder="Enter sleeve length"
                  required
                  className="w-full"
                />
                <FormikControl
                  control="input"
                  type="text"
                  label="Inseam"
                  name="inseam"
                  placeholder="Enter inseam measurement"
                  required
                  className="w-full"
                />
                <FormikControl
                  control="input"
                  type="text"
                  label="Thigh"
                  name="thigh"
                  placeholder="Enter thigh measurement"
                  required
                  className="w-full"
                />
                <FormikControl
                  control="input"
                  type="text"
                  label="Calf"
                  name="calf"
                  placeholder="Enter calf measurement"
                  required
                  className="w-full"
                />
              </div>

              {/* Additional Notes Section */}
              <div className="bg-gray-50 rounded-lg p-4">
                <button
                  type="button"
                  onClick={() => setShowNoteForTailor(!showNoteForTailor)}
                  className="flex items-center justify-between w-full text-left"
                >
                  <span className="text-lg font-medium text-primary">
                    Additional Notes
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
                      name="additionalNotes"
                      placeholder="Enter any additional notes or special instructions"
                      className="w-full"
                    />
                  </div>
                )}
              </div>

              {/* Custom Fields Section */}
              <div className="bg-gray-50 rounded-lg p-4">
                <button
                  type="button"
                  onClick={() => setShowAdditionalField(!showAdditionalField)}
                  className="flex items-center justify-between w-full text-left"
                >
                  <span className="text-lg font-medium text-primary">
                    Custom Fields (Optional)
                  </span>
                  <IoAddCircleOutline
                    size={24}
                    className={`text-primary transition-transform ${
                      showAdditionalField ? "rotate-45" : ""
                    }`}
                  />
                </button>
                {showAdditionalField && (
                  <div className="mt-4 space-y-4">
                    <div>
                      <label className="text-[14px] font-[600] mb-1 block">
                        Preferences:
                      </label>
                      <FormikControl
                        control="input"
                        type="text"
                        name="preferences"
                        placeholder="Enter preferences"
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="text-[14px] font-[600] mb-1 block">
                        Additional Field:
                      </label>
                      <FormikControl
                        control="input"
                        type="text"
                        name="additionalField"
                        placeholder="Enter additional information"
                        className="w-full"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <Button
                  type="submit"
                  className="bg-primary text-white rounded-lg !text-base w-full md:w-auto md:px-20"
                  disable={formik.isSubmitting || !formik.isValid}
                  loading={formik.isSubmitting || addMutation.isLoading}
                >
                  Add Measurement
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>

      {/* Measurements List */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-6 text-primary">
          My Measurements
        </h2>

        {isLoading ? (
          <div className="text-center py-8">
            <p className="text-gray-500">Loading measurements...</p>
          </div>
        ) : measurementsList.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No measurements added yet.</p>
            <p className="text-sm text-gray-400 mt-2">
              Add your first measurement using the form above.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {measurementsList.map((measurement, index) => (
              <div
                key={measurement.profileId || measurement.measurementId || index}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {measurement.profileName || `Measurement ${index + 1}`}
                    </h3>
                    {measurement.createdAt && (
                      <p className="text-sm text-gray-500 mt-1">
                        Added: {new Date(measurement.createdAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDelete(measurement.profileId || measurement.measurementId)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                      disabled={deleteMutation.isLoading}
                    >
                      <FiTrash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Bust</p>
                    <p className="font-medium">{measurement.bust}"</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Waist</p>
                    <p className="font-medium">{measurement.waist}"</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Hips</p>
                    <p className="font-medium">{measurement.hips}"</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Shoulder Width</p>
                    <p className="font-medium">{measurement.shoulderWidth}"</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Arm Length</p>
                    <p className="font-medium">{measurement.armLength}"</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Leg Length</p>
                    <p className="font-medium">{measurement.legLength}"</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Neck</p>
                    <p className="font-medium">{measurement.neck}"</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Sleeve Length</p>
                    <p className="font-medium">{measurement.sleeveLength}"</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Inseam</p>
                    <p className="font-medium">{measurement.inseam}"</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Thigh</p>
                    <p className="font-medium">{measurement.thigh}"</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Calf</p>
                    <p className="font-medium">{measurement.calf}"</p>
                  </div>
                </div>

                {(measurement.additionalNotes ||
                  (measurement.customFields && Object.keys(measurement.customFields).length > 0)) && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    {measurement.additionalNotes && (
                      <div className="mb-2">
                        <p className="text-sm text-gray-500">Additional Notes:</p>
                        <p className="text-sm">{measurement.additionalNotes}</p>
                      </div>
                    )}
                    {measurement.customFields && Object.keys(measurement.customFields).length > 0 && (
                      <div>
                        <p className="text-sm text-gray-500 mb-2">Custom Fields:</p>
                        {Object.entries(measurement.customFields).map(([key, value]) => (
                          <div key={key} className="mb-1">
                            <p className="text-sm">
                              <span className="font-medium capitalize">{key}:</span> {value}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

