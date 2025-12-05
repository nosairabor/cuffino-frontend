"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiTrash2, FiMinus, FiPlus } from "react-icons/fi";
import { Playfair_Display } from "next/font/google";
import DesktopNavbar from "@/components/navbars/desktopNavbar";
import Footer from "@/components/footer";
import useUtility from "@/core/zustand/utility";
import { IoChevronBack } from "react-icons/io5";
import MobileNavbar from "@/components/navbars/mobileNavabr";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import useAuth from "@/core/zustand/auth.store";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CartServices } from "@/services/cart";
import { OrdersServices } from "@/services/orders";
import Button from "@/components/button";

const playFair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair_display",
});

const OrderCheckoutPage = () => {
  // Note: Using API-based cart management instead of local cart store
  const router = useRouter();
  const [totalAmount, setTotalAmount] = useState(null);
  const [taxAmount, setTaxAmount] = useState(null);
  const [shippingCost, setShippingCost] = useState(null);
  const [totalDiscount, setTotalDiscount] = useState(null);
  const [createOrderLoader, setCreateOrderLoader] = useState(false);
  const [currentOrderId, setCurrentOrderId] = useState(null);
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { clientSecret, setClientSecret, orderId, setOrderId } = useUtility();

  // Refetch cart when page becomes visible
  useEffect(() => {
    if (user?.userId) {
      queryClient.invalidateQueries({ queryKey: ["getCart", user?.userId] });
    }
  }, [user?.userId, queryClient]);

  // Removed demo items - cart should only show actual user items

  const handleQuantityChange = (cartItemId, newQuantity) => {
    if (newQuantity < 1) {
      toast.error("Quantity must be at least 1");
      return;
    }
    updateCartItem.mutate({ cartItemId, quantity: newQuantity });
  };

  const getOrder = useQuery({
    queryKey: ["getOrders", orderId],
    queryFn: async () => {
      // if (!getCart?.data?.cartId) return;
      const response = await OrdersServices.getOrder(orderId);
      return response?.data;
    },
    enabled: !!orderId,
  });

  const initiatePayment = useMutation({
    mutationFn: async () => {
      if (!orderId) return;
      try {
        const response = await OrdersServices.initiatePayment(orderId, {
          paymentMethod: "CARD",
          successUrl: `https://yourapp.com/payment/success?orderId=${orderId}`,
          cancelUrl: `https://yourapp.com/payment/cancel?orderId=${orderId}`,
          returnUrl: `https://yourapp.com/payment/return?orderId=${orderId}`,
        });
        return response?.data;
      } catch (error) {
        // toast.error("Failed to initiate order");
      }
    },
    onSuccess: (data) => {
      toast.success("Order initiated successfully");
      setClientSecret(data?.clientSecret);
      router.push("/checkout/stripe");
    },
    onError: (error) => {
      toast.error("Failed to initiate order");
    },
  });

  //   useEffect(() => {
  //     createOrder();
  //   }, [getCart?.data?.cartId]);

  // Update state when order data is available
  useEffect(() => {
    if (getOrder?.data) {
      setTaxAmount(getOrder?.data?.tax);
      setShippingCost(getOrder?.data?.shippingFee);
      setTotalDiscount(getOrder?.data?.discountTotal);
      setTotalAmount(getOrder?.data?.totalPrice);
    }
  }, [getOrder?.data]);

  const orderItems = getOrder?.data?.items || [];

  return (
    <div className="">
      {/* Header with Navbar */}
      <div className=" linearGradientBackground  pb-12">
        <div className="xl:px-[100px]">
          <DesktopNavbar textColor={`!text-black`} />
        </div>
        <MobileNavbar utilityClassName="px-6 md:px-9 lg:px-[100px]" />
        <div className="flex justify-between items-center pt-10 px-5 md:px-8 lg:px-[100px] ">
          <Link
            href="/cart"
            className="  text-[22px] lg:text-[33px] text-primary flex gap-x-1 items-center "
          >
            <IoChevronBack className="font-black" />
            <p>Cart</p>
          </Link>
          <Link href="/products" className="text-primary hover:underline">
            Continue shopping
          </Link>
        </div>
      </div>
      <div className="">
        <h2 className="text-3xl font-semibold pt-10 pb-5 text-center">
          Your Order
        </h2>

        {/* Cart Content */}
        {getOrder?.isPending ? (
          <div className="flex justify-center items-center h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : getOrder?.data?.items.length === 0 ? (
          <div className="bg-gray-50 py-[90px] flex items-center justify-center">
            <div className="text-center">
              <div className="mb-6">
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
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                No order found
              </h2>
              <p className="text-gray-600 mb-6">
                Add some beautiful African prints to get started!
              </p>
              <div className="pt-4">
                <Link
                  href="/products"
                  className="bg-primary text-white px-6 py-3  rounded-md font-semibold hover:bg-opacity-90 transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white min-h-screen md:px-9 lg:px-[100px] 2xl:px-[100px] py-12">
            {/* Cart Header */}
            {/* <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Cart</h1>
            <Link href="/products" className="text-primary hover:underline">
              ← Product
            </Link>
          </div>
          <Link 
            href="/products" 
            className="text-primary hover:underline font-medium"
          >
            Continue shopping
          </Link>
        </div> */}

            {/* Warning Message */}
            {/* <div className="border-2 border-red-500 bg-red-50 mx-4 md:mx-0 p-4 mb-8 rounded-md">
            <p className="text-red-700 text-sm">
              Kindly note that production timeline would be X -Y working days.
              Ensure accurate size/ measurement have been provided on selected
              order. If unsure of sizing, please refer to Sizing Chart.
            </p>
          </div> */}

            {/* Cart Items */}

            <div className="bg-white rounded-lg shadow-sm border mb-8">
              {/* Table Header */}
              <div className=" gap-4 p-6 border-b bg-gray-50 font-semibold text-gray-700">
                <div className="col-span-3 md:col-span-6 text-primary">
                  PRODUCT
                </div>
                {/* <div className="col-span-2 md:col-span-2 text-center">PRICE</div>
                <div className="col-span-2 md:col-span-2 text-center">QTY</div>
                <div className="col-span-2 md:col-span-2 text-center">TOTAL</div> */}
              </div>

              {/* Cart Items */}
              {orderItems?.map((item) => (
                <div
                  key={item?.orderItemId}
                  className=" gap-4 py-6 px-3 md:px-6 md:py-6 border-b items-center text-sm md:text-base"
                >
                  {/* Product Info */}
                  <div className="flex items-center space-x-1 md:space-x-4 ">
                    <div className="flex md:flex-row flex-col items-center gap-x-4">
                      <div className="relative w-20 h-20 rounded-md overflow-hidden">
                        <Image
                          src={item?.productImages[0]?.imageUrl || ""}
                          alt={
                            item?.productImages[0]?.altText || "Product image"
                          }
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

            {/* Cart Summary */}
            <div className="bg-white shadow-sm p-1 bg-[#F8F8F8] !rounded-[10px] mb-20">
              <div className="md:flex md:justify-between md:items-center py-4 px-6 bg-[#F8F8F8] border-b border-[#F9E6D0]">
                <span className="text-lg font-semibold text-primary">
                  Taxes:{" "}
                </span>
                <span className="text-base md:text-sm text-primary">
                  {taxAmount === null ? (
                    <div className="h-4 w-12 bg-gray-300 rounded animate-pulse"></div>
                  ) : (
                    `$${taxAmount.toFixed(2)}`
                  )}
                </span>
              </div>
              <div className="md:flex md:justify-between md:items-center py-4 px-6 bg-[#F8F8F8] border-b border-[#F9E6D0]">
                <span className="text-lg font-semibold text-primary">
                  Total Discount:{" "}
                </span>
                <span className="text-base md:text-sm text-primary">
                  {totalDiscount === null ? (
                    <div className="h-4 w-12 bg-gray-300 rounded animate-pulse"></div>
                  ) : (
                    `$${totalDiscount.toFixed(2)}`
                  )}
                </span>
              </div>
              <div className="flex justify-between items-center py-4 px-6 bg-[#F8F8F8]">
                <span className="text-lg font-semibold text-primary">
                  Grand Total:
                </span>
                <span className="text-base md:text-sm text-primary">
                  {!totalAmount ? (
                    <div className="h-4 w-12 bg-gray-300 rounded animate-pulse"></div>
                  ) : (
                    `$${totalAmount}`
                  )}
                </span>
              </div>
            </div>

            {/* Checkout Button */}

            {/* terms and conditions */}
            <div className="bg-[#F8F8F8] rounded-lg mb-20">
              <div className=" p-6 text-primary flex justify-between text-lg font-semibold border-b border-[#F9E6D0] pb-4">
                <p>Payment via</p>
                <p className="pr-[90px]">Credit Card</p>
              </div>
              <div className="p-6">
                <p className="text-[#3A2D28] ">
                  Estimated time to shipping and delivery - 3 months from time
                  of receiving order
                </p>
              </div>
              <div className="flex items-center justify-between p-6">
                <div className="flex items-center">
                  <input type="checkbox" id="terms" className="mr-2" />
                  <label htmlFor="terms" className="text-[#3A2D28] ">
                    I have read and agree to the website{" "}
                    <span className="text-primary font-light underline">
                      terms and conditions
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <div className="flex justify-center ">
              <div className="">
                <Button
                  type="button"
                  onClick={() => initiatePayment.mutate()}
                  disable={
                    !orderId || initiatePayment?.isPending || createOrderLoader
                  }
                  className={`px-12 !py-5  rounded-md font-semibold text-lg transition-colors ${
                    initiatePayment?.isPending
                      ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                      : "bg-primary text-white hover:bg-opacity-90"
                  }`}
                >
                  {initiatePayment?.isPending ? "Processing..." : "Pay Now"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default OrderCheckoutPage;
