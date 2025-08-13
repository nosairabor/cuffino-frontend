'use client'

import Image from "next/image";
import DesktopNavbar from "@/components/navbars/desktopNavbar";
import { Playfair_Display } from "next/font/google";
import Button from "@/components/button";
import { FaArrowRight } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";
import Link from "next/link";
import Footer from "@/components/footer";
import ProductCard from "@/components/reusables/ProductCard";
import MobileNavbar from "@/components/navbars/mobileNavabr";
import CarouselField from "@/components/carousel";
import { useEffect, useState } from "react";

const playFair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair_display",
});



const shopCuffino = [
  {
    id: 1,
    text: "African Prints/ Fabric",
    imageUrl: "/assets/images/heroSection/Frame10.svg",
  },
  {
    id: 2,
    text: "Style",
    imageUrl: "/assets/images/heroSection/Frame11.svg",
  },
  {
    id: 3,
    text: "Sewing",
    imageUrl: "/assets/images/heroSection/Frame12.svg",
  },
  {
    id: 4,
    text: "Delivery",
    imageUrl: "/assets/images/heroSection/Frame19.svg",
  },
];

const ourCollection = [
  {
    id: 1,
    text: "Bridal Aso-Ebi",
    imageUrl: "/assets/images/homePage/ourCollection/collection1.svg",
  },
  {
    id: 2,
    text: "Traditional",
    imageUrl: "/assets/images/homePage/ourCollection/collection2.svg",
  },
  {
    id: 3,
    text: "Family Aso-Ebi",
    imageUrl: "/assets/images/homePage/ourCollection/collection3.svg",
  },
  {
    id: 4,
    text: "Prom",
    imageUrl: "/assets/images/homePage/ourCollection/collection4.svg",
  },
];

const ourProducts = [
  {
    id: 1,
    title: "Aso Oke Two-piece",
    price: "$16.00",
    imageUrl: "/assets/images/ourProducts/Frame25.svg",
  },
  {
    id: 2,
    title: "Aso Oke Bubu",
    price: "$16.00",
    imageUrl: "/assets/images/ourProducts/Frame26.svg",
  },
  {
    id: 3,
    title: "Adire Two-piece",
    price: "$16.00",
    imageUrl: "/assets/images/ourProducts/Frame27.svg",
  },
  {
    id: 4,
    title: "Ankara Kimono",
    price: "$16.00",
    imageUrl: "/assets/images/ourProducts/Frame28.svg",
  },
  {
    id: 5,
    title: "Aso Oke Two-piece",
    price: "$16.00",
    imageUrl: "/assets/images/ourProducts/Frame25.svg",
  },
  {
    id: 6,
    title: "Aso Oke Bubu",
    price: "$16.00",
    imageUrl: "/assets/images/ourProducts/Frame26.svg",
  },
  {
    id: 7,
    title: "Adire Two-piece",
    price: "$16.00",
    imageUrl: "/assets/images/ourProducts/Frame27.svg",
  },
  {
    id: 8,
    title: "Ankara Kimono",
    price: "$16.00",
    imageUrl: "/assets/images/ourProducts/Frame28.svg",
  },
  {
    id: 9,
    title: "Aso Oke Two-piece",
    price: "$16.00",
    imageUrl: "/assets/images/ourProducts/Frame25.svg",
  },
  {
    id: 10,
    title: "Aso Oke Bubu",
    price: "$16.00",
    imageUrl: "/assets/images/ourProducts/Frame26.svg",
  },
  {
    id: 11,
    title: "Adire Two-piece",
    price: "$16.00",
    imageUrl: "/assets/images/ourProducts/Frame27.svg",
  },
  {
    id: 12,
    title: "Ankara Kimono",
    price: "$16.00",
    imageUrl: "/assets/images/ourProducts/Frame28.svg",
  },
];

const productQualities = [
  {
    id: 1,
    imageUrl: "/assets/images/homePage/productQualities/Frame41.svg",
  },
  {
    id: 2,
    imageUrl: "/assets/images/homePage/productQualities/Frame42.svg",
  },
  {
    id: 3,
    imageUrl: "/assets/images/homePage/productQualities/Frame43.svg",
  },
  {
    id: 4,
    imageUrl: "/assets/images/homePage/productQualities/Frame44.svg",
  },
];



export default function Home() {
  const [placeholder, setPlaceholder] = useState("");

  useEffect(() => {
  const updatePlaceholder = () => {
    setPlaceholder(window.innerWidth < 1024 ? "Your Email" : "Email");
  };

  updatePlaceholder(); // Run on mount
  window.addEventListener("resize", updatePlaceholder);

  return () => window.removeEventListener("resize", updatePlaceholder);
}, []);

  return (
    <div className="">
      <div className=" relative lg:px-[100px] lg:px-[150px] 2xl:px-[200px] md:bg-hero bg-center bg-cover bg-no-repeat  xl:h-screen w-screen ">
        <DesktopNavbar />

        {/* hero */}
        <div className=" hidden lg:flex flex-col items-center justify-center h-full -translate-y-[100px] gap-y-12">
          <div
            className={`${playFair.className} leading-tight font-[500] text-[40px] text-white flex flex-col items-center`}
          >
            <h2 className="uppercase">Custom African Prints</h2>
            <h2 className="uppercase">Just for you</h2>
          </div>
          <div className="flex justify-center">
            <Link href="/products">
              <button
                type="button"
                className="bg-white text-[#A86746] flex items-center px-4 py-2 text-lg rounded-lg gap-2"
              >
                <p>Shop Now</p>
                <FaArrowRight className="text-base" />
              </button>
            </Link>
          </div>
        </div>
      </div>

      <MobileNavbar />
      {/* mobile hero */}
      <div className="px-6 pt-9 lg:hidden">
        <div className=" lg:hidden bg-hero rounded-md bg-center bg-cover bg-no-repeat w-full h-[260px] ">
          <div className="flex flex-col items-center justify-center h-full gap-y-5">
            <div
              className={`${playFair.className} leading-tight font-[500] text-xl text-white flex flex-col items-center`}
            >
              <h2 className="uppercase">Custom African Prints</h2>
              <h2 className="uppercase">Just for you</h2>
            </div>
            <div className="flex justify-center">
              <Link href="/products">
                <button
                  type="button"
                  className="bg-white text-[#A86746] flex items-center px-4 py-2 text-sm rounded-lg gap-2"
                >
                  <p>Shop Now</p>
                  <FaArrowRight className="text-base" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* mobile shop cuffino */}
      {/* <div className=" md:px-[100px] px-6 py-[50px]">
        <div className=" flex flex-col justify-center items-center">
          <h3 className="text-primary text-xl font-semibold">Shop Cuffino</h3>
          <p className="text-sm pt-4 flex text-center justify-center items-center">
            At Cuffino, we offer you authentic African prints sewn just for you
          </p>
        </div>
        <div className="flex flex-wrap md:flex-nowrap items-center justify-center md:justify-evenly space-y-8  pt-12 gap-x-8">
          {shopCuffino.map((item) => (
            <div
              className="cursor-pointer flex flex-col justify-center items-center"
              key={item.id}
            >
              <div className="">
                <Image
                  height={0}
                  width={0}
                  src={`${item?.imageUrl}`}
                  className="w-auto h-full"
                  alt=""
                />
              </div>
              <p className="text-xl pt-4">{item?.text}</p>
            </div>
          ))}
        </div>
      </div>
      */}

      {/* desktop shop cuffino */}
      <div className=" md:px-[100px] px-6 lg:px-[150px] 2xl:px-[200px] py-[40px] lg:py-[70px]">
        <div className=" flex flex-col justify-center items-center">
          <h3 className="text-primary text-xl lg:text-3xl font-semibold">
            Shop Cuffino
          </h3>
          <p className="text-sm lg:text-lg pt-4 lg:pt-6 text-center">
            At Cuffino, we offer you authentic African prints
            <br className="lg:hidden" /> sewn just for you
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 items-center justify-center md:justify-evenly lg:space-y-8 lg:pt-6 lg:pt-12 gap-x-8">
          {shopCuffino.map((item) => (
            <div
              className={`${
                item?.id % 2 === 0 ? " mt-[100px] lg:mt-0" : ""
              } cursor-pointer flex flex-col justify-center items-center relative`}
              key={item.id}
            >
              <div className="">
                <Image
                  height={0}
                  width={0}
                  src={`${item?.imageUrl}`}
                  className="w-[110px] h-auto lg:w-auto lg:h-full"
                  alt=""
                />
                {item?.id === 2 && (
                  <Image
                    height={0}
                    width={0}
                    src="/assets/images/homePage/arrows/Arrow1.svg"
                    className="block lg:hidden w-[70px] h-auto absolute -top-[25px] -left-[45px]"
                    alt=""
                  />
                )}
                {item?.id === 3 && (
                  <Image
                    height={0}
                    width={0}
                    src="/assets/images/homePage/arrows/Arrow2.svg"
                    className="block lg:hidden w-[95px] h-auto absolute -top-[65px] -rotate-12 left-[135px]"
                    alt=""
                  />
                )}
                {item?.id === 3 && (
                  <Image
                    height={0}
                    width={0}
                    src="/assets/images/homePage/arrows/Arrow3.svg"
                    className="block lg:hidden w-[67px] h-auto absolute top-[85px]  left-[130px]"
                    alt=""
                  />
                )}
              </div>
              <p className="text-sm lg:text-xl pt-4">{item?.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* our collection */}
      <div className="pt-8">
        <div className="bg-primary w-screen px-6 pt-[50px] lg:pt-[90px] pb-[90px] lg:pb-[130px]">
          <div className="text-white flex flex-col justify-center items-center gap-y-5">
            <h3 className="font-semibold text-xl lg:text-3xl">
              Our Collection
            </h3>
            <div className="flex flex-col text-sm lg:text-lg font-light items-center leading-snug">
              <p className="text-center">
                Explore our curated collections designed to elevate every moment
                . <br className="hidden lg:block" /> Let Cuffino help you bring
                your style to life with timeless pieces that celebrate culture,
                heritage, and contemporary style.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center gap-y-[100px] pt-[90px]">
            {ourCollection.map((item) => (
              <div className="flex flex-col items-center gap-y-4" key={item.id}>
                <div className="">
                  <Image
                    height={0}
                    width={0}
                    src={`${item?.imageUrl}`}
                    className="w-[260px] h-auto lg:w-auto lg:h-[80%]"
                    alt=""
                  />
                </div>
                <div className="flex flex-col">
                  <p>
                    <Link
                      href=""
                      className="  text-white text-base lg:text-2xl"
                    >
                      {item?.text}
                    </Link>
                  </p>
                  <div className="h-[1px] lg:h-[1.3px] bg-white -mt-1"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Products */}
      <div className="hidden lg:block pt-[80px] md:px-[100px] lg:px-[150px] 2xl:px-[200px]">
        <div className=" flex flex-col justify-center items-center gap-y-6">
          <h3 className="text-primary text-3xl font-semibold">Our Products</h3>
          <p className="text-lg">
            At Cuffino, we offer you authentic African prints sewn just for you
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 pt-6">
            {ourProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </div>

      <div className=" lg:px-0 lg:hidden pt-[50px]">
        <div className="px-6 flex flex-col items-center justify-center items-center gap-y-4">
          <h3 className="text-primary text-xl font-semibold">Our Products</h3>
          <p className="text-sm text-center">
            At Cuffino, we offer you authentic African styles
            <br className="lg:hidden" /> sewn just for you
          </p>
        </div>

        <CarouselField />
      </div>

      {/* Signup for new collections */}
      <div className="bg-primary w-screen mt-[70px] py-[40px] lg:py-[75px] px-6 lg:px-0">
        <div className="flex flex-col justify-center items-center">
          <p className="text-white text-2xl lg:text-3xl font-semibold pb-4">
            Be the first to know!
          </p>
          <p className="text-white lg:text-lg text-center lg:text-left">
            Sign up and be on our list for new collections
            <br className="lg:hidden" /> and exclusive offers
          </p>
          <div className="flex flex-col gap-y-9 w-full lg:w-[560px]">
            <div className="relative pt-8">
              <input
                placeholder={
                  placeholder
                }
                className="px-3 py-5 lg:px-5 lg:py-5 border border-white lg:border-0 bg-primary lg:bg-white min-w-full lg:w-[560px] placeholder:text-[#EBF0F94D] placeholder:lg:text-[#94A3B8] text-white placeholder:font-light  placeholder:text-base placeholder:pl-0 placeholder:lg:pl-4  rounded-md"
              />
              <div className="absolute translate-x-3 -translate-y-[41px] text-[#94A3B8]">
                <MdOutlineMail className="text-lg hidden lg:block" />
              </div>
            </div>
            <div className="flex justify-center ">
              <button
                type="button"
                className="bg-white lg:bg-[#F9E6D0] text-black lg:text-primary flex justify-center items-center w-full lg:max-w-[150px] items-center px-4 py-3 lg:py-2 text-sm lg:text-lg rounded-md gap-2 font-medium lg:font-normal"
              >
                <p>Subscribe</p>
                <FaArrowRight className="text-base hidden lg:block" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Product qualities pictures */}
      <div className="py-[40px] lg:py-[80px] px-6 md:px-[100px] lg:px-[150px] 2xl:px-[200px]">
        <div className="grid grid-cols-2 lg:grid-cols-4  justify-center gap-x-5">
          {productQualities.map((item) => (
            <div className="" key={item.id}>
              <Image
                height={0}
                width={0}
                src={`${item?.imageUrl}`}
                className="w-auto h-full"
                alt=""
              />
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
