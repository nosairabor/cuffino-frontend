"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { ErrorMessage, useFormikContext } from "formik";
import { TextError } from "../utils";
import { IoCloudUploadOutline, IoCloseCircle } from "react-icons/io5";

const Dropzone = ({
  name = "",
  label,
  className = "",
  accept = { "image/*": [".jpeg", ".jpg", ".png", ".gif", ".webp"] },
  maxFiles = 1,
  maxSize = 5 * 1024 * 1024, // 5MB default
}) => {
  const { setFieldValue, values, setFieldTouched } = useFormikContext();
  const [preview, setPreview] = useState(null);

  const onDrop = useCallback(
    (acceptedFiles) => {
      if (acceptedFiles && acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        setFieldValue(name, file);
        setFieldTouched(name, true);

        // Create preview URL
        const previewUrl = URL.createObjectURL(file);
        setPreview(previewUrl);
      }
    },
    [name, setFieldValue, setFieldTouched]
  );

  const { getRootProps, getInputProps, isDragActive, fileRejections } =
    useDropzone({
      onDrop,
      accept,
      maxFiles,
      maxSize,
      multiple: false,
    });

  // Cleanup preview URL on unmount or when file changes
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const removeFile = (e) => {
    e.stopPropagation();
    setFieldValue(name, null);
    if (preview) {
      URL.revokeObjectURL(preview);
      setPreview(null);
    }
  };

  const currentFile = values[name];

  return (
    <div className="sharp-sans flex flex-col space-y-1">
      {label && (
        <label className="sharp-sans text-[14px] font-[600] pointer-events-none max-w-[75%]">
          {label}
        </label>
      )}

      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors
          ${
            isDragActive
              ? "border-primary bg-primary/5"
              : "border-[#DCDFF1] hover:border-primary/50"
          }
          ${className}
        `}
      >
        <input {...getInputProps()} />

        {preview && currentFile ? (
          <div className="relative inline-block">
            <img
              src={preview}
              alt="Preview"
              className="max-h-[150px] max-w-full rounded-lg object-contain mx-auto"
            />
            <button
              type="button"
              onClick={removeFile}
              className="absolute -top-2 -right-2 text-red-500 hover:text-red-700 bg-white rounded-full"
            >
              <IoCloseCircle size={24} />
            </button>
            <p className="text-sm text-gray-600 mt-2 truncate max-w-[200px] mx-auto">
              {currentFile.name}
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <IoCloudUploadOutline className="text-4xl text-gray-400" />
            {isDragActive ? (
              <p className="text-primary font-medium">Drop the image here...</p>
            ) : (
              <>
                <p className="text-gray-600">
                  Drag & drop an image here, or click to select
                </p>
                <p className="text-xs text-gray-400">
                  Supported: JPG, PNG, GIF, WebP (max 5MB)
                </p>
              </>
            )}
          </div>
        )}
      </div>

      {fileRejections.length > 0 && (
        <p className="text-red-500 text-sm">
          {fileRejections[0]?.errors[0]?.message || "File rejected"}
        </p>
      )}

      <ErrorMessage
        name={name}
        children={(msg) => <TextError children={msg} />}
      />
    </div>
  );
};

export default Dropzone;
