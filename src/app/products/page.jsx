"use client";

import React, { useState } from "react";
import Link from "next/link";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import ProductCard from "@/components/reusables/ProductCard";
import DesktopNavbar from "@/components/navbars/desktopNavbar";
import Footer from "@/components/footer";
import RecentlyViewedProducts from "@/components/reusables/RecentlyViewedProducts";

const ProductsPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("Featured");

  // Mock product data based on the image
  const products = [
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
    },
    // Repeat the same products to fill 16 slots as shown in the image
    {
      id: 5,
      title: "Aso Oke Two-piece",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame25.svg"
    },
    {
      id: 6,
      title: "Aso Oke Bubu",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame26.svg"
    },
    {
      id: 7,
      title: "Adire Two-piece",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame27.svg"
    },
    {
      id: 8,
      title: "Ankara Kimono",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame28.svg"
    },
    {
      id: 9,
      title: "Aso Oke Two-piece",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame25.svg"
    },
    {
      id: 10,
      title: "Aso Oke Bubu",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame26.svg"
    },
    {
      id: 11,
      title: "Adire Two-piece",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame27.svg"
    },
    {
      id: 12,
      title: "Ankara Kimono",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame28.svg"
    },
    {
      id: 13,
      title: "Aso Oke Two-piece",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame25.svg"
    },
    {
      id: 14,
      title: "Aso Oke Bubu",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame26.svg"
    },
    {
      id: 15,
      title: "Adire Two-piece",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame27.svg"
    },
    {
      id: 16,
      title: "Ankara Kimono",
      price: "$16.00",
      imageUrl: "/assets/images/ourProducts/Frame28.svg"
    }
  ];

  const totalProducts = 40; // As shown in the image
  const productsPerPage = 16;
  const totalPages = Math.ceil(totalProducts / productsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="">
      {/* Header with Navbar */}
      <div className="bg-black relative md:px-[100px] lg:px-[150px] 2xl:px-[200px] w-screen">
        <DesktopNavbar />
      </div>

      {/* Main Content */}
      <div className="bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:px-[100px]  2xl:px-[200px]">
          {/* Recently Viewed Products */}
          <RecentlyViewedProducts maxProducts={4} />

          {/* Header Section */}
          <div className="mb-8">
            {/* Back to Shop */}
            <div className="mb-4">
              <Link 
                href="/" 
                className="inline-flex items-center text-gray-600 hover:text-gray-900 text-lg font-medium"
              >
                <IoChevronBack className="w-5 h-5 mr-1" />
                Shop
              </Link>
            </div>

            {/* Product Count and Sorting */}
            <div className="flex justify-between items-center">
              <p className="text-gray-600">
                Showing 1-16 of {totalProducts} products
              </p>
              <div className="flex items-center space-x-2">
                <span className="text-gray-600">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  <option value="Featured">Featured</option>
                  <option value="Price: Low to High">Price: Low to High</option>
                  <option value="Price: High to Low">Price: High to Low</option>
                  <option value="Newest">Newest</option>
                  <option value="Oldest">Oldest</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center space-x-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 rounded-md border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <IoChevronBack className="w-4 h-4" />
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  currentPage === page
                    ? "bg-gray-900 text-white"
                    : "border border-gray-300 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {page}
              </button>
            ))}
            
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2 rounded-md border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <IoChevronForward className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ProductsPage;
