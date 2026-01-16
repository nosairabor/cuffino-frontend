"use client";

import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { UserServices } from "@/services/user";
import useAuth from "@/core/zustand/auth.store";
import Button from "@/components/button";
import AddressConfirmationModal from "@/components/modals/AddressConfirmationModal";
import AutoComplete from "@/components/input/AutoComplete";
import CustomModal from "@/components/modals";
import AddressFormModal from "@/components/modals/AddressFormModal";

// [Step 1] List, add, edit, delete, set as default
export default function UserDeliveryAddresses() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [modalMode, setModalMode] = useState(null); // 'add' | 'edit'
  const [editAddress, setEditAddress] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);

  // Fetch addresses
  const { data, isLoading, error } = useQuery({
    queryKey: ["addresses", user?.userId],
    queryFn: async () => {
      const res = await UserServices.getUsersAddresses(user?.userId);
      return res?.data;
    },
    enabled: !!user?.userId,
  });
  const addresses = data || [];

  // Mutations
  const deleteMutation = useMutation({
    mutationFn: async (addressId) => {
      await UserServices.deleteUserAddressDetails(user.userId, addressId);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["addresses", user?.userId] }),
  });

  const setDefaultMutation = useMutation({
    mutationFn: async (addressId) => {
      await UserServices.setDefaultAddress(user.userId, addressId);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["addresses", user?.userId] }),
  });

  // Handlers
  const handleDelete = (addressId) => {
    setLoadingAction(true);
    deleteMutation.mutate(addressId, {
      onSettled: () => setLoadingAction(false),
    });
  };

  const handleSetDefault = (addressId) => {
    setLoadingAction(true);
    setDefaultMutation.mutate(addressId, {
      onSettled: () => setLoadingAction(false),
    });
  };

  const openAddModal = () => {
    setModalMode("add");
    setEditAddress(null);
    setShowModal(true);
  };

  const openEditModal = (address) => {
    setModalMode("edit");
    setEditAddress(address);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditAddress(null);
  };

  // Render
  return (
    <div className="bg-white rounded shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-primary">My Delivery Addresses</h2>
        <Button type="button" className="bg-primary text-white rounded" onClick={openAddModal}>
          Add Address
        </Button>
      </div>
      {isLoading ? (
        <p>Loading addresses...</p>
      ) : error ? (
        <p className="text-red-600">Failed to load addresses.</p>
      ) : addresses.length === 0 ? (
        <p>No addresses found. Click 'Add Address' to add one.</p>
      ) : (
        <div className="space-y-4">
          {addresses.map((address) => (
            <div
              key={address.id}
              className={`border rounded p-4 flex justify-between items-center ${address.isDefault ? "border-primary bg-primary/5" : "border-gray-200"}`}
            >
              <div>
                <div className="font-medium text-gray-900">{address.streetAddress}</div>
                {address.addressLine2 && (
                  <div className="text-sm text-gray-600">{address.addressLine2}</div>
                )}
                <div className="text-xs text-gray-500">
                  {address.city}, {address.state} {address.postalCode}
                  {address.country && `, ${address.country}`}
                </div>
                {address.label && (
                  <div className="text-xs text-gray-500 mt-1 italic">{address.label}</div>
                )}
                {address.isDefault && <span className="inline-block mt-1 py-1 px-2 text-xs font-semibold bg-primary text-white rounded">Default</span>}
              </div>
              <div className="flex items-center gap-2">
                <Button type="button" className="bg-gray-200 text-gray-700 rounded px-3" onClick={() => openEditModal(address)}>
                  Edit
                </Button>
                <Button
                  type="button"
                  className="bg-red-100 text-red-600 rounded px-3"
                  onClick={() => handleDelete(address.addressId)}
                  loading={loadingAction && deleteMutation.variables === address.addressId}
                  disable={loadingAction}
                >
                  Delete
                </Button>
                {!address.isDefault && (
                  <Button
                    type="button"
                    className="bg-primary text-white rounded px-3"
                    onClick={() => handleSetDefault(address.addressId)}
                    loading={loadingAction && setDefaultMutation.variables === address.addressId}
                    disable={loadingAction}
                  >
                    Set as Default
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      {showModal && (
        <AddressFormModal
          isVisible={showModal}
          onClose={closeModal}
          onSubmit={async (values, actions) => {
            // Decide: add or edit
            setLoadingAction(true);
            try {
              const addressPayload = {
                streetAddress: values.streetAddress,
                addressLine2: values.addressLine2 || "",
                city: values.city,
                state: values.state,
                postalCode: values.postalCode,
                country: values.country,
                label: values.label || "",
                isDefault: values.isDefault,
              };

              if (modalMode === "add") {
                await UserServices.addAddress(user.userId, addressPayload);
              } else if (modalMode === "edit" && editAddress) {
                await UserServices.editUserAddressDetails(
                  user.userId,
                  editAddress.addressId,
                  addressPayload
                );
              }
              await queryClient.invalidateQueries({ queryKey: ["addresses", user.userId] });
              closeModal();
            } catch (err) {
              actions.setSubmitting(false);
            } finally {
              setLoadingAction(false);
            }
          }}
          initialValues={
            modalMode === "edit" && editAddress
              ? {
                  streetAddress: editAddress.streetAddress || "",
                  addressLine2: editAddress.addressLine2 || "",
                  city: editAddress.city || "",
                  state: editAddress.state || "",
                  postalCode: editAddress.postalCode || "",
                  country: editAddress.country || "",
                  label: editAddress.label || "",
                  isDefault: editAddress.isDefault || false,
                }
              : {
                  streetAddress: "",
                  addressLine2: "",
                  city: "",
                  state: "",
                  postalCode: "",
                  country: "",
                  label: "",
                  isDefault: false,
                }
          }
          submitLabel={modalMode === "add" ? "Add Address" : "Save Changes"}
          loading={loadingAction}
        />
      )}
    </div>
  );
}

