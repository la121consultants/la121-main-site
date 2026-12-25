import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const Page = ({ children }: { children: ReactNode }) => (
  <div className="site site-page">
    <Navbar />
    <main>{children}</main>
    <Footer />
  </div>
);

export const Arrow = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M4 10h12M11 5l5 5-5 5" />
  </svg>
);
