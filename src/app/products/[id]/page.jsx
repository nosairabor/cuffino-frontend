"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { IoChevronBack } from "react-icons/io5";
import DesktopNavbar from "@/components/navbars/desktopNavbar";
import Footer from "@/components/footer";
import Image from "next/image";
import { useParams } from "next/navigation";
import ProductCard from "@/components/reusables/ProductCard";
import RecentlyViewedProducts from "@/components/reusables/RecentlyViewedProducts";
import { addToRecentlyViewed } from "@/components/utils/recentlyViewedUtils";
import useCart from "@/core/zustand/cart.store";
import { toast } from "sonner";

const ProductDetailPage = () => {
    const { id } = useParams();
    const [selectedSize, setSelectedSize] = useState("");
    const [selectedHeight, setSelectedHeight] = useState("");
    const [selectedColor, setSelectedColor] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState("description");
    const { addToCart } = useCart();

    // Mock product data - in a real app, this would come from an API
    const product = {
        id: id,
        title: "Aso Oke Bubu",
        price: "$16.00",
        mainImage: "/assets/images/ourProducts/Frame25.svg",
        thumbnails: [
            "/assets/images/ourProducts/Frame25.svg",
            "/assets/images/ourProducts/Frame26.svg"
        ],
        description: "Oversized bubu gown with a V-neck line and bell sleeve above the elbow, with bilateral pockets. No zipper at back or sides.",
        fabric: "Aso-Oke",
        sizes: ["XS", "S", "M", "L", "XL"],
        heights: ["5'0\" - 5'3\"", "5'4\" - 5'7\"", "5'8\" - 5'11\"", "6'0\" - 6'3\""],
        colors: ["Green", "Blue", "Red", "Yellow"]
    };

    // Similar products data
    const similarProducts = [
        {
            id: 1,
            title: "Aso Oke Two-piece",
            price: "$16.00",
            imageUrl: "/assets/images/ourProducts/Frame25.svg"
        },
        {
            id: 2,
            title: "Aso Oke Bubu",
            price: "$16.00",
            imageUrl: "/assets/images/ourProducts/Frame26.svg"
        },
        {
            id: 3,
            title: "Adire Two-piece",
            price: "$16.00",
            imageUrl: "/assets/images/ourProducts/Frame27.svg"
        },
        {
            id: 4,
            title: "Ankara Kimono",
            price: "$16.00",
            imageUrl: "/assets/images/ourProducts/Frame28.svg"
        }
    ];

    const handleQuantityChange = (increment) => {
        const newQuantity = quantity + increment;
        if (newQuantity >= 1) {
            setQuantity(newQuantity);
        }
    };

    // Track this product as recently viewed
    useEffect(() => {
        const productForTracking = {
            id: product.id,
            title: product.title,
            price: product.price,
            imageUrl: product.mainImage
        };
        addToRecentlyViewed(productForTracking);
    }, [product.id, product.title, product.price, product.mainImage]);

    return (
        <div className="">
            {/* Header with Navbar */}
            <div className="bg-black relative md:px-[100px] lg:px-[150px] 2xl:px-[200px] w-screen">
                <DesktopNavbar />
            </div>

            {/* Main Content */}
            <div className="bg-gray-50 min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:px-[100px] lg:px-[150px] 2xl:px-[200px]">
                    {/* Back to Products */}
                    <div className="mb-8">
                        <Link
                            href="/products"
                            className="inline-flex items-center text-gray-600 hover:text-gray-900 text-lg font-medium"
                        >
                            <IoChevronBack className="w-5 h-5 mr-1" />
                            &lt; Shop
                        </Link>
                    </div>

                    {/* Product Details */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                        {/* Product Images */}
                        <div className="space-y-4">
                            {/* Main Image */}
                            <div className="relative">
                                <Image
                                    height={500}
                                    width={500}
                                    src={product.mainImage}
                                    className="w-full h-auto object-cover rounded-lg"
                                    alt={product.title}
                                />
                            </div>
                            {/* Thumbnail Images */}
                            <div className="grid grid-cols-2 gap-4">
                                {product.thumbnails.map((thumbnail, index) => (
                                    <div key={index} className="relative">
                                        <Image
                                            height={120}
                                            width={120}
                                            src={thumbnail}
                                            className="w-full h-auto object-cover rounded-lg cursor-pointer"
                                            alt={`${product.title} thumbnail ${index + 1}`}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="space-y-6">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
                                <p className="text-2xl font-semibold text-primary">{product.price}</p>
                            </div>

                            <div>
                                <p className="text-gray-600 leading-relaxed mb-4">{product.description}</p>
                                <p className="text-gray-600"><strong>Fabric:</strong> {product.fabric}</p>
                                <p className="text-gray-600"><strong>Custom sizing available</strong></p>
                            </div>

                            {/* Size Selection */}
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-lg font-semibold text-gray-900">Size: (US) *</h3>
                                    <Link href="/products/size-chart" className="text-primary text-sm">Size chart available</Link>
                                </div>
                                <select
                                    value={selectedSize}
                                    onChange={(e) => setSelectedSize(e.target.value)}
                                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                                >
                                    <option value="">Please choose</option>
                                    {product.sizes.map((size) => (
                                        <option key={size} value={size}>{size}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Height Selection */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">Height *</h3>
                                <select
                                    value={selectedHeight}
                                    onChange={(e) => setSelectedHeight(e.target.value)}
                                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                                >
                                    <option value="">Please choose</option>
                                    {product.heights.map((height) => (
                                        <option key={height} value={height}>{height}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Color Selection */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">Color</h3>
                                <select
                                    value={selectedColor}
                                    onChange={(e) => setSelectedColor(e.target.value)}
                                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                                >
                                    <option value="">Please choose</option>
                                    {product.colors.map((color) => (
                                        <option key={color} value={color}>{color}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Quantity Selector */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">Quantity</h3>
                                <div className="flex items-center space-x-3">
                                    <button
                                        onClick={() => handleQuantityChange(-1)}
                                        className="w-10 h-10 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50"
                                    >
                                        -
                                    </button>
                                    <input
                                        type="number"
                                        value={quantity}
                                        onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                                        className="w-20 h-10 border border-gray-300 rounded-md text-center focus:outline-none focus:ring-2 focus:ring-primary"
                                        min="1"
                                    />
                                    <button
                                        onClick={() => handleQuantityChange(1)}
                                        className="w-10 h-10 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            {/* Add to Cart Button */}
                            <div className="pt-6">
                                <button 
                                    onClick={() => {
                                        addToCart(product, quantity);
                                        toast.success(`${product.title} added to cart!`);
                                    }}
                                    className="w-full bg-primary text-white py-3 px-6 rounded-md font-semibold hover:bg-opacity-90 transition-colors"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Product Information Tabs */}
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-16">
                        {/* Tab Navigation */}
                        <div className="lg:col-span-1">
                            <div className="space-y-2">
                                <button
                                    onClick={() => setActiveTab("description")}
                                    className={`w-full text-left p-3 rounded-md transition-colors ${activeTab === "description"
                                        ? "bg-primary text-white"
                                        : "text-gray-600 hover:bg-gray-100"
                                        }`}
                                >
                                    Description
                                </button>
                                <button
                                    onClick={() => setActiveTab("care")}
                                    className={`w-full text-left p-3 rounded-md transition-colors ${activeTab === "care"
                                        ? "bg-primary text-white"
                                        : "text-gray-600 hover:bg-gray-100"
                                        }`}
                                >
                                    Care Instruction
                                </button>
                                <button
                                    onClick={() => setActiveTab("information")}
                                    className={`w-full text-left p-3 rounded-md transition-colors ${activeTab === "information"
                                        ? "bg-primary text-white"
                                        : "text-gray-600 hover:bg-gray-100"
                                        }`}
                                >
                                    Information
                                </button>
                            </div>
                        </div>

                        {/* Tab Content */}
                        <div className="lg:col-span-3">
                            <div className="bg-white p-6 rounded-lg">
                                {activeTab === "description" && (
                                    <div>
                                        <p className="text-gray-600 leading-relaxed">{product.description}</p>
                                        <p className="text-gray-600 leading-relaxed mt-4">{product.description}</p>
                                    </div>
                                )}
                                {activeTab === "care" && (
                                    <div>
                                        <p className="text-gray-600">Care instructions will be displayed here.</p>
                                    </div>
                                )}
                                {activeTab === "information" && (
                                    <div>
                                        <p className="text-gray-600">Additional product information will be displayed here.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Recently Viewed Products */}
                    <RecentlyViewedProducts maxProducts={4} />
                </div>
            </div>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default ProductDetailPage;
