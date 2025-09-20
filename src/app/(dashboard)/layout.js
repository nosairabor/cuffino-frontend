"use client";

import { Suspense } from "react";

const DashboardLayout = ({ children }) => {
  return (
    <section>
      <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
    </section>
  );
};

export default DashboardLayout;
