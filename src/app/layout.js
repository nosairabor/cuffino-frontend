"use client"
import { DM_Sans } from "next/font/google";
import { QueryClientProvider } from "react-query";
import queryClient from "@/queryClient";
import { Toaster } from "sonner";
import "./globals.css"; 

const dm_sans = DM_Sans({
  subsets: ["latin"],
  variable: '--font-dm_sans',
});

// export const metadata = {
//   title: "Cufino - Next Js Fashion Store eCommerce Tailwind CSS Landing Template",
//   description: "Next Js Fashion Store eCommerce Tailwind CSS Landing Template",
// };

export default function RootLayout({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
       
      <html lang="en" className="light scroll-smooth dm_sans" dir="ltr">
        <body className={`${dm_sans.variable} `}>
          {children}
          <Toaster richColors/>
        </body>
      </html>
    </QueryClientProvider>
  );
}

