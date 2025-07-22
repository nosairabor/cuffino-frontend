import React from "react";
import Link from "next/link";
// import {
//   footerServices,
//   footerShopping1,
//   footerShopping2,
//   footerShopping3,
//   footerSocial,
//   paymentCart,
// } from "../app/data/data";

import Image from "next/image";
import {
  FiShoppingCart,
  FiDribbble,
  FiLinkedin,
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiMail,
  FiYoutube,
  FiGithub,
  FiGitlab,
  FiHelpCircle,
  FiBookmark,
  FiSettings,
} from "react-icons/fi";
import { Playfair_Display } from "next/font/google";

const playFair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair_display",
});

const paymentCart = [
  "/assets/images/homePage/payments/american-express.jpg",
  "/assets/images/homePage/payments/discover.jpg",
  "/assets/images/homePage/payments/mastercard.jpg",
  "/assets/images/homePage/payments/paypal.jpg",
  "/assets/images/homePage/payments/visa.jpg",
];

const footerSocial = [
  {
    icon: FiShoppingCart,
    link: "https://1.envato.market/Cufino-next",
  },
  {
    icon: FiDribbble,
    link: "https://dribbble.com/shreethemes",
  },
  {
    icon: FiLinkedin,
    link: "http://linkedin.com/company/shreethemes",
  },
  {
    icon: FiFacebook,
    link: "https://www.facebook.com/shreethemes",
  },
  {
    icon: FiInstagram,
    link: "https://www.instagram.com/shreethemes",
  },
  {
    icon: FiTwitter,
    link: "https://twitter.com/shreethemes",
  },
  {
    icon: FiMail,
    link: "mailto:support@shreethemes.in",
  },
];

export default function Footer() {
  return (
    <footer className="footer bg-primary relative text-white">
      <div className=" relative">
 
     
            <div className="py-[60px] md:px-[100px] lg:px-[150px] 2xl:px-[320px]">
              <div className="">
                <div className="">
                  <div
                    className={`${playFair.className} text-white flex flex-col items-start gap-2`}
                  >
                    <p className="uppercase text-3xl font-medium">CUFFINO</p>
                    <p className="italic text-xs font-normal">
                      Custom Fit for Now
                    </p>
                  </div>
                  <p className="mt-6">
                    Upgrade your style with our curated sets.<br/> Choose confidence,
                    embrace your unique look.
                  </p>
                  <ul className="list-none mt-6 space-x-2">
                    {footerSocial.map((item, index) => {
                      let Icon = item.icon;
                      return (
                        <li className="inline" key={index}>
                          <Link
                            href={item.link}
                            target="_blank"
                            className="size-8 inline-flex items-center justify-center tracking-wide align-middle text-base border  rounded-md hover:text-orange-500"
                          >
                            <Icon
                              className="h-4 w-4 align-middle"
                              title="Buy Now"
                            ></Icon>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* <div className="lg:col-span-6 md:col-span-12">
                                    <h5 className="tracking-[1px] text-gray-100 font-semibold">Shopping & Clothes</h5>

                                    <div className="grid md:grid-cols-12 grid-cols-1">
                                        <div className="md:col-span-4">
                                            <ul className="list-none footer-list mt-6">
                                                {footerShopping1.map((item,index) =>{
                                                    return(
                                                        <li className="ms-0 mt-[10px]" key={index}><Link href="" className="text-gray-300 hover:text-gray-400 duration-500 ease-in-out"><i className="mdi mdi-chevron-right"></i> {item}</Link></li>
                                                    )
                                                })}
                                            </ul>
                                        </div>
                                
                                        <div className="md:col-span-4">
                                            <ul className="list-none footer-list mt-6">
                                                {footerShopping2.map((item,index) =>{
                                                    return(
                                                        <li className="ms-0 mt-[10px]" key={index}><Link href="" className="text-gray-300 hover:text-gray-400 duration-500 ease-in-out"><i className="mdi mdi-chevron-right"></i> {item} </Link></li>
                                                    )
                                                })}
                                            </ul>
                                        </div>
                                
                                        <div className="md:col-span-4">
                                            <ul className="list-none footer-list mt-6">
                                                {footerShopping3.map((item,index)=>{
                                                    return(
                                                        <li className="mt-[10px] ms-0" key={index}><Link href="" className="text-gray-300 hover:text-gray-400 duration-500 ease-in-out"><i className="mdi mdi-chevron-right"></i> {item}</Link></li>
                                                    )
                                                })}
                                            </ul>
                                        </div>
                                    </div>
                                </div> */}

                {/* <div className="lg:col-span-3 md:col-span-4">
                                    <h5 className="tracking-[1px] text-gray-100 font-semibold">Newsletter</h5>
                                    <p className="mt-6">Sign up and receive the latest tips via email.</p>
                                    <form>
                                        <div className="grid grid-cols-1">
                                            <div className="my-3">
                                                <label className="form-label">Write your email <span className="text-red-600">*</span></label>
                                                <div className="form-icon relative mt-2">
                                                    <FiMail className="size-4 absolute top-3 start-4"></FiMail>
                                                    <input type="email" className="ps-12 rounded w-full py-2 px-3 h-10 bg-gray-800 border-0 text-gray-100 focus:shadow-none focus:ring-0 placeholder:text-gray-200 outline-none" placeholder="Email" name="email" required=""/>
                                                </div>
                                            </div>
                                        
                                            <button type="submit" id="submitsubscribe" name="send" className="py-2 px-5 inline-block font-semibold tracking-wide align-middle duration-500 text-base text-center bg-[#3A2D28] text-white rounded-md">Subscribe</button>
                                        </div>
                                    </form>
                                </div> */}
              </div>
            </div>
     
    

        {/* <div className="grid grid-cols-1">
                    <div className="py-[30px] px-0 border-t border-slate-800">
                        <div className="grid lg:grid-cols-4 md:grid-cols-2">
                            {footerServices.map((item,index) =>{
                                return(
                                    <div className="flex items-center lg:justify-center" key={index}>
                                        <i className={`align-middle text-lg mb-0 me-2 ${item.icon}`}></i>
                                        <h6 className="mb-0 font-medium">{item.name}</h6>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div> */}
      </div>

      <div className="py-[30px] px-0 border-t border-slate-800">
        <div className="md:px-[100px] lg:px-[150px] 2xl:px-[200px] container relative text-center">
          <div className="grid md:grid-cols-2 items-center">
            <div className="md:text-start text-center">
              <p className="mb-0">
                © {new Date().getFullYear()} Cufino. Design & Develop with{" "}
                <i className="mdi mdi-heart text-red-600"></i> by{" "}
                <Link
                  href="https://shreethemes.in/"
                  target="_blank"
                  className="text-reset"
                >
                  Shreethemes
                </Link>
                .
              </p>
            </div>

            <ul className="list-none md:text-end text-center mt-6 md:mt-0 space-x-1">
              {paymentCart.map((item, index) => {
                return (
                  <li className="inline" key={index}>
                    <Link href="">
                      <Image
                        src={item}
                        width={38}
                        height={24}
                        className="max-h-6 rounded inline"
                        title="American Express"
                        alt=""
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
