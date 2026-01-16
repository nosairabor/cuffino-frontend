"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import useAuth from "@/core/zustand/auth.store";
import { usePathname, useRouter } from "next/navigation";
import { ClipLoader } from "react-spinners";
import DesktopNavbar from "@/components/navbars/desktopNavbar";
import MobileNavbar from "@/components/navbars/mobileNavabr";
import { IoChevronBack } from "react-icons/io5";
import Usertab from "@/components/reusables/user-tab";

const pageTitleMap = {
  "/user-account": "Account",
  "/user-profile": "Profile",
  "/user-billing": "Billing",
  "/user-payment": "Payment",
  "/user-notification": "Notifications",
  "/user-setting": "Settings",
  "/user-measurement": "Measurements",
  "/user-orders": "Orders",
  "/user-delivery-address": "Delivery Address"
};

const DashboardLayout = ({ children }) => {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isMounted, setIsMounted] = useState(false);

  // Wait for client-side hydration to complete
  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    // Only check authentication after component has mounted (hydration complete)
    if (isMounted && !user) {
      router.push(`/login?from=${encodeURIComponent(pathname)}`);
    }
  }, [user, router, pathname, isMounted]);

  // Show loading state during hydration or if user is not authenticated
  if (!isMounted || !user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <ClipLoader color="#A86746" size={40} />
      </div>
    );
  }

  const pageTitle = pageTitleMap[pathname] || "Dashboard";

  return (
    <div className="">
      <div className="linearGradientBackground pb-12">
        <div className="xl:px-[100px]">
          <DesktopNavbar textColor={`!text-black`} />
        </div>
        <MobileNavbar utilityClassName="px-6 md:px-9 lg:px-[100px]" />
        <Link
          href="/"
          className="px-5 md:px-8 lg:px-[100px] text-[22px] lg:text-[33px] text-primary flex gap-x-1 items-center pt-[40px] lg:pt-[70px]"
        >
          <IoChevronBack className="font-black" />
          <p>{pageTitle}</p>
        </Link>
      </div>

      <section className="relative lg:pb-24 pb-16">
        <div className="px-4 md:px-[120px] relative pt-[40px] md:pt-[70px]">
          <div className="md:flex md:gap-x-12">
            <Usertab />

            <div className="lg:w-3/4 md:w-2/3 md:px-3 mt-6 md:mt-0">
              <Suspense
                fallback={
                  <div className="flex justify-center items-center h-screen">
                    <ClipLoader color="#A86746" size={40} />
                  </div>
                }
              >
                {children}
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardLayout;
