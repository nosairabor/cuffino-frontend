"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FiCheckCircle, FiHome, FiShoppingBag } from "react-icons/fi";
import Footer from "@/components/footer";
import { Playfair_Display } from "next/font/google";
import MobileNavbar from "@/components/navbars/mobileNavabr";
import DesktopNavbar from "@/components/navbars/desktopNavbar";
import { IoChevronBack } from "react-icons/io5";

const playFair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair_display",
});

const CheckoutSuccessPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    const orderIdParam = searchParams.get("orderId");
    if (orderIdParam) {
      setOrderId(orderIdParam);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className=" linearGradientBackground  pb-12">
        <div className="xl:px-[100px]">
          <DesktopNavbar textColor={`!text-black`} />
        </div>
        <MobileNavbar utilityClassName="px-6 md:px-9 lg:px-0 lg:px-[100px]" />
      </div>

      {/* Main Content */}
      <div className="flex-1 px-4 md:px-8 lg:px-16 xl:px-24 2xl:px-32 py-16">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="mb-8">
            <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <FiCheckCircle className="w-12 h-12 text-green-600" />
            </div>
          </div>

          {/* Success Message */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Thank You for Your Order!
            </h1>
            <p className="text-lg text-gray-600 mb-4">
              Your order has been successfully placed and is being processed.
            </p>
            {orderId && (
              <p className="text-sm text-gray-500">
                Order ID:{" "}
                <span className="font-mono font-medium">{orderId}</span>
              </p>
            )}
          </div>

          {/* Order Details */}
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              What's Next?
            </h2>
            <div className="space-y-4 text-left">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">
                    Order Confirmation
                  </h3>
                  <p className="text-sm text-gray-600">
                    You'll receive an email confirmation with your order details
                    shortly.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">
                    Production Timeline
                  </h3>
                  <p className="text-sm text-gray-600">
                    Your custom pieces will be crafted within 7-14 working days.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">
                    Shipping Updates
                  </h3>
                  <p className="text-sm text-gray-600">
                    We'll keep you updated on the progress and shipping status.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="flex items-center justify-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              <FiHome className="w-5 h-5" />
              <span>Continue Shopping</span>
            </Link>
            <Link
              href="/products"
              className="flex items-center justify-center space-x-2 bg-white text-primary border-2 border-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors"
            >
              <FiShoppingBag className="w-5 h-5" />
              <span>Browse Products</span>
            </Link>
          </div>

          {/* Additional Info */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Need help?</strong> Contact our customer support at{" "}
              <a href="mailto:support@cuffino.com" className="underline">
                support@cuffino.com
              </a>{" "}
              or call us at +1 (555) 123-4567
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default CheckoutSuccessPage;
