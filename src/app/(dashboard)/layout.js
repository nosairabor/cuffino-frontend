"use client";

import { Suspense, useEffect } from "react";
import useAuth from "@/core/zustand/auth.store";
import { useRouter } from "next/navigation";

const DashboardLayout = ({ children }) => {
  const { loggedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loggedIn) {
      router.push("/login");
    }
  }, [loggedIn, router]);

  if (!loggedIn) {
    return null;
  }

  return (
    <section>
      <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
    </section>
  );
};

export default DashboardLayout;
