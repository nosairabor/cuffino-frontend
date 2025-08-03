"use client";

import { Suspense } from "react";

const AuthLayout = ({ children }) => {
  return (
    <section>
      <Suspense fallback={<>Loading...</>}>{children}</Suspense>
    </section>
  );
};

export default AuthLayout;
