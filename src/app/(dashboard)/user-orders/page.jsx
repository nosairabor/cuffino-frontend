"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import useAuth from "@/core/zustand/auth.store";
import { OrdersServices } from "@/services/orders";
import { FiX } from "react-icons/fi";

export default function UserOrders() {
  const { user } = useAuth();
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch all orders
  const { data: ordersData, isLoading } = useQuery({
    queryKey: ["getAllOrders", user?.userId],
    queryFn: async () => {
      const response = await OrdersServices.getAllOrders(user?.userId);
      // Handle both array response and wrapped response
      return Array.isArray(response?.data) ? response.data : response?.data?.data || [];
    },
    enabled: !!user?.userId,
  });

  // Fetch selected order details
  const { data: orderDetails, isLoading: isLoadingOrderDetails } = useQuery({
    queryKey: ["getOrder", selectedOrderId],
    queryFn: async () => {
      const response = await OrdersServices.getOrder(selectedOrderId);
      return response?.data;
    },
    enabled: !!selectedOrderId && isModalOpen,
  });

  const orders = Array.isArray(ordersData) ? ordersData : [];

  const handleOrderClick = (orderId) => {
    setSelectedOrderId(orderId);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedOrderId(null);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatCurrency = (amount, currency = "USD") => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
    }).format(amount);
  };

  return (
    <>
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-6 text-primary">My Orders</h2>

        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto"></div>
            <p className="text-gray-500 mt-4">Loading orders...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-8">
            <div className="mx-auto w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-4">
              <svg
                className="w-10 h-10 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </div>
            <p className="text-gray-500">No orders found.</p>
            <p className="text-sm text-gray-400 mt-2">
              Your order history will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.orderId}
                onClick={() => handleOrderClick(order.orderId)}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Order #{order.orderId}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {formatDate(order.orderDate)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-primary">
                      {formatCurrency(order.totalPrice, order.currency)}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {order.currency}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
              <h2 className="text-2xl font-semibold text-primary">
                Order Details
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <FiX size={24} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {isLoadingOrderDetails ? (
                <div className="flex justify-center items-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                </div>
              ) : orderDetails ? (
                <>
                  {/* Order Items */}
                  <div className="bg-white rounded-lg shadow-sm border mb-6">
                    {/* Table Header */}
                    <div className="gap-4 p-6 border-b bg-gray-50 font-semibold text-gray-700">
                      <div className="col-span-3 md:col-span-6 text-primary">
                        PRODUCT
                      </div>
                    </div>

                    {/* Order Items */}
                    {orderDetails.items?.map((item) => (
                      <div
                        key={item?.orderItemId}
                        className="gap-4 py-6 px-3 md:px-6 md:py-6 border-b items-center text-sm md:text-base"
                      >
                        {/* Product Info */}
                        <div className="flex items-center space-x-1 md:space-x-4">
                          <div className="flex md:flex-row flex-col items-center gap-x-4">
                            <div className="relative w-20 h-20 rounded-md overflow-hidden">
                              <Image
                                src={item?.productImages[0]?.imageUrl || ""}
                                alt={item?.productImages[0]?.altText || "Product image"}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <h3 className="font-semibold pt-1 md:pt-0 text-primary">
                                {`${item?.productName} ${" "} ${" "} x${
                                  item?.quantity
                                }`}
                              </h3>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Summary */}
                  <div className="bg-white shadow-sm p-1 bg-[#F8F8F8] !rounded-[10px]">
                    <div className="md:flex md:justify-between md:items-center py-4 px-6 bg-[#F8F8F8] border-b border-[#F9E6D0]">
                      <span className="text-lg font-semibold text-primary">
                        Taxes:{" "}
                      </span>
                      <span className="text-base md:text-sm text-primary">
                        {orderDetails.tax === null ||
                        orderDetails.tax === undefined ? (
                          <div className="h-4 w-12 bg-gray-300 rounded animate-pulse"></div>
                        ) : (
                          formatCurrency(orderDetails.tax, orderDetails.currency)
                        )}
                      </span>
                    </div>
                    <div className="md:flex md:justify-between md:items-center py-4 px-6 bg-[#F8F8F8] border-b border-[#F9E6D0]">
                      <span className="text-lg font-semibold text-primary">
                        Total Discount:{" "}
                      </span>
                      <span className="text-base md:text-sm text-primary">
                        {orderDetails.discountTotal === null ||
                        orderDetails.discountTotal === undefined ? (
                          <div className="h-4 w-12 bg-gray-300 rounded animate-pulse"></div>
                        ) : (
                          formatCurrency(
                            orderDetails.discountTotal,
                            orderDetails.currency
                          )
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-4 px-6 bg-[#F8F8F8]">
                      <span className="text-lg font-semibold text-primary">
                        Grand Total:
                      </span>
                      <span className="text-base md:text-sm text-primary">
                        {!orderDetails.totalPrice ? (
                          <div className="h-4 w-12 bg-gray-300 rounded animate-pulse"></div>
                        ) : (
                          formatCurrency(
                            orderDetails.totalPrice,
                            orderDetails.currency
                          )
                        )}
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500">Failed to load order details.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

