"use client";

import { Suspense, useEffect } from "react";
import useAuth from "@/core/zustand/auth.store";
import { usePathname, useRouter } from "next/navigation";
import { ClipLoader } from "react-spinners";

const DashboardLayout = ({ children }) => {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!user) {
      router.push(`/login?from=${encodeURIComponent(pathname)}`);
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  return (
    <section>
      <Suspense
        fallback={
          <div className="flex justify-center items-center h-screen">
            <ClipLoader color="#A86746" size={40} />
          </div>
        }
      >
        {children}
      </Suspense>
    </section>
  );
};

export default DashboardLayout;
