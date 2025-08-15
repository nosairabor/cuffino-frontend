"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiTrash2, FiMinus, FiPlus } from "react-icons/fi";
import { Playfair_Display } from "next/font/google";
import DesktopNavbar from "@/components/navbars/desktopNavbar";
import Footer from "@/components/footer";
import useCart from "@/core/zustand/cart.store";
import { IoChevronBack } from "react-icons/io5";
import MobileNavbar from "@/components/navbars/mobileNavabr";

const playFair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair_display",
});

const CartPage = () => {
  const { items, total, removeFromCart, updateQuantity } = useCart();

  // Add some default items if cart is empty (for demo purposes)
  useEffect(() => {
    if (items.length === 0) {
      // Add demo items to show the cart functionality
      const demoItems = [
        {
          id: 1,
          title: "Aso Oke Bubu",
          price: "$16.00",
          imageUrl: "/assets/images/ourProducts/Frame26.svg",
          quantity: 1,
        },
        {
          id: 2,
          title: "Adire Two-piece",
          price: "$16.00",
          imageUrl: "/assets/images/ourProducts/Frame27.svg",
          quantity: 1,
        },
      ];

      demoItems.forEach((item) => {
        useCart.getState().addToCart(item, item.quantity);
      });
    }
  }, [items.length]);

  const handleQuantityChange = (productId, newQuantity) => {
    updateQuantity(productId, newQuantity);
  };

  const formatPrice = (price) => {
    return parseFloat(price.replace("$", "")).toFixed(2);
  };

  const calculateItemTotal = (price, quantity) => {
    return (parseFloat(price.replace("$", "")) * quantity).toFixed(2);
  };

  if (items.length === 0) {
    return (
      <div className="">
        <div className="md:px-[100px] lg:px-[100px] linearGradientBackground  pb-12">
          <DesktopNavbar textColor={`!text-black`} />
          <Link
            href=""
            className="text-[33px] text-primary flex gap-x-1 items-center pt-[70px]"
          >
            <IoChevronBack className="font-black" />
            <p>Shop</p>
          </Link>
        </div>
        <div className="bg-gray-50 min-h-screen flex items-center justify-center">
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
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-6">
              Add some beautiful African prints to get started!
            </p>
            <Link
              href="/products"
              className="bg-primary text-white px-6 py-3 rounded-md font-semibold hover:bg-opacity-90 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="">
      {/* Header with Navbar */}
      <div className=" linearGradientBackground  pb-12">
        <div className="xl:px-[100px]">
          <DesktopNavbar textColor={`!text-black`} />
        </div>
        <MobileNavbar utilityClassName="px-6 md:px-9 lg:px-[100px]" />
        <div className="flex justify-between items-center mt-10 px-5 md:px-8 lg:px-[100px] ">
          <div>
            <h1 className="text-3xl font-semibold text-primary mb-2">Cart</h1>
          </div>
          <Link
            href="/products"
            className="text-primary hover:underline font-medium"
          >
            Continue shopping
          </Link>
        </div>
      </div>

      {/* Cart Content */}
      <div className="bg-gray-50 min-h-screen md:px-9 lg:px-[100px] 2xl:px-[100px] py-12">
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
        <div className="border-2 border-red-500 bg-red-50 mx-4 md:mx-0 p-4 mb-8 rounded-md">
          <p className="text-red-700 text-sm">
            Kindly note that production timeline would be X -Y working days.
            Ensure accurate size/ measurement have been provided on selected
            order. If unsure of sizing, please refer to Sizing Chart.
          </p>
        </div>

        {/* Cart Items */}
        <div className="bg-white rounded-lg shadow-sm border mb-8">
          {/* Table Header */}
          <div className="grid grid-cols-9 md:grid-cols-12 gap-4 p-6 border-b bg-gray-50 font-semibold text-gray-700">
            <div className="col-span-3 md:col-span-6">PRODUCT</div>
            <div className="col-span-2 md:col-span-2 text-center">PRICE</div>
            <div className="col-span-2 md:col-span-2 text-center">QTY</div>
            <div className="col-span-2 md:col-span-2 text-center">TOTAL</div>
          </div>

          {/* Cart Items */}
          {items.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-9 md:grid-cols-12 gap-4 py-6 px-3 md:px-6 md:py-6 border-b items-center text-sm md:text-base"
            >
              {/* Product Info */}
              <div className="col-span-3 md:col-span-6 flex items-center space-x-1 md:space-x-4">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                >
                  <FiTrash2 size={20} />
                </button>
                <div className="flex md:flex-row flex-col items-center gap-x-4">
                  <div className="relative w-20 h-20 rounded-md overflow-hidden">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Price */}
              <div className="col-span-2 md:col-span-2 text-center">
                <span className="font-medium text-gray-900">{item.price}</span>
              </div>

              {/* Quantity */}
              <div className="col-span-2 md:col-span-2 flex justify-center">
                <div className="flex items-center border rounded-md">
                  <button
                    onClick={() =>
                      handleQuantityChange(item.id, item.quantity - 1)
                    }
                    className="p-2 hover:bg-gray-100 transition-colors"
                    disabled={item.quantity <= 1}
                  >
                    <FiMinus size={16} />
                  </button>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) =>
                      handleQuantityChange(
                        item.id,
                        parseInt(e.target.value) || 1
                      )
                    }
                    className="w-5 md:w-16 text-center border-none focus:outline-none"
                    min="1"
                  />
                  <button
                    onClick={() =>
                      handleQuantityChange(item.id, item.quantity + 1)
                    }
                    className="p-2 hover:bg-gray-100 transition-colors"
                  >
                    <FiPlus size={16} />
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="col-span-2 md:col-span-2 text-center">
                <span className="font-semibold text-gray-900">
                  ${calculateItemTotal(item.price, item.quantity)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold text-gray-900">
              Subtotal:
            </span>
            <span className="text-lg font-semibold text-gray-900">
              ${total.toFixed(2)}
            </span>
          </div>
          <div className="md:flex md:justify-between md:items-center">
            <span className="text-lg font-semibold text-gray-900">Taxes: </span>
            <span className="text-base md:text-sm text-gray-600">
              Taxes and shipping to be calculated at checkout
            </span>
          </div>
        </div>

        {/* Checkout Button */}
        <div className="flex justify-center">
          <Link href="/checkout">
            <button className="bg-primary text-white px-12 py-4 rounded-md font-semibold text-lg hover:bg-opacity-90 transition-colors">
              Checkout
            </button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default CartPage;
