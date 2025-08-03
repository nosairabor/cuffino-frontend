"use client";

import { Suspense } from "react";

const CheckOutLayout = ({ children }) => {
  return (
    <section>
      <Suspense fallback={<>Loading...</>}>{children}</Suspense>
    </section>
  );
};

export default CheckOutLayout;
