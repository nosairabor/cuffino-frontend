import Image from "next/image";
import styles from "./page.module.css";
import DesktopNavbar from "@/components/navbars/desktopNavbar";
import { Playfair_Display } from "next/font/google";
import Button from "@/components/button";
import { FaArrowRight } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";
import Link from "next/link";
import Footer from "@/components/footer";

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
  return (
    <div className="">
      <div className="hero-bg-position relative md:px-[100px] lg:px-[150px] 2xl:px-[200px] bg-hero-mobile  md:bg-hero bg-center bg-cover bg-no-repeat  xl:h-screen w-screen ">
        <DesktopNavbar />

        {/* hero */}
        <div className="mt-[170px] flex flex-col gap-y-12">
          <div
            className={`${playFair.className} leading-tight font-[500] text-[40px] text-white flex flex-col items-center`}
          >
            <h2 className="uppercase">Custom African Prints</h2>
            <h2 className="uppercase">Just for you</h2>
          </div>
          <div className="flex justify-center">
            <button
              type="button"
              className="bg-white text-[#A86746] flex items-center px-4 py-2 text-lg rounded-lg gap-2"
            >
              <p>Shop Now</p>
              <FaArrowRight className="text-base" />
            </button>
          </div>
        </div>
      </div>

      {/* shop cuffino */}
      <div className="-translate-y-12 md:px-[100px] lg:px-[150px] 2xl:px-[200px]">
        <div className=" flex flex-col justify-center items-center">
          <h3 className="text-primary text-3xl font-semibold">Shop Cuffino</h3>
          <p className="text-lg pt-6">
            At Cuffino, we offer you authentic African prints sewn just for you
          </p>
        </div>
        <div className="flex justify-between pt-12 gap-x-8">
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

      {/* Our Products */}
      <div className="pt-7 md:px-[100px] lg:px-[150px] 2xl:px-[200px]">
        <div className=" flex flex-col justify-center items-center gap-y-6">
          <h3 className="text-primary text-3xl font-semibold">Our Products</h3>
          <p className="text-lg">
            At Cuffino, we offer you authentic African prints sewn just for you
          </p>
          <div className="grid grid-cols-4 gap-5 pt-6">
            {ourProducts.map((item) => (
              <div className="group" key={item.id}>
                <div className="relative overflow-hidden duration-500">
                  <Image
                    height={0}
                    width={0}
                    src={`${item?.imageUrl}`}
                    className="w-auto h-full duration-500 group-hover:rounded-lg"
                    alt=""
                  />
                  <div className="absolute -bottom-20 group-hover:bottom-3 start-3 end-3 duration-500">
                    <Link
                      href="/shop-cart"
                      className="py-2 px-5 inline-block font-semibold tracking-wide align-middle duration-500 text-base text-center bg-[#3A2D28] text-white w-full rounded-md"
                    >
                      Add to Cart
                    </Link>
                  </div>
                </div>
                <div className="flex flex-col  pt-3">
                  <p className="text-lg font-semibold">{item.title}</p>
                  <p className="text-sm font-medium">{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Signup for new collections */}
      <div className="bg-primary w-screen mt-[70px] py-[75px]">
        <div className="flex flex-col justify-center items-center">
          <p className="text-white font-medium text-[22px]">
            Sign up and be on our list for new collections and exclusive offers
          </p>
          <div className="flex flex-col gap-y-9">
            <div className="relative pt-8">
              <input
                placeholder="Email"
                className="p-5 bg-white w-[560px] placeholder:font-light  placeholder:text-base placeholder:pl-4 placeholder:text-[#94A3B8] rounded-md"
              />
              <div className="absolute translate-x-3 -translate-y-[41px] text-[#94A3B8]">
                <MdOutlineMail className="text-lg" />
              </div>
            </div>
            <div className="flex justify-center">
              <button
                type="button"
                className="bg-[#F9E6D0] text-primary flex items-center px-4 py-2 text-lg rounded-md gap-2"
              >
                <p>Subscribe</p>
                <FaArrowRight className="text-base" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Product qualities pictures */}
      <div className="py-[80px] md:px-[100px] lg:px-[150px] 2xl:px-[200px]">
        <div className="flex justify-center gap-x-5">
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
