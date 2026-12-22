"use client";

import Image from "next/image";
import { dark } from "@clerk/themes";
import { PricingTable } from "@clerk/nextjs";

import { useCurrentTheme } from "@/hooks/use-current-theme";

const Page = () => {
  const currentTheme = useCurrentTheme();

  return ( 
    <div className="flex flex-col max-w-3xl mx-auto w-full">
      <section className="space-y-6 pt-[16vh] 2xl:pt-48">
        <div className="flex flex-col items-center">
          <Image 
            src="/logo.svg"
            alt="Vibe"
            width={50}
            height={50}
            className="hidden md:block"
          />
        </div>
        <div className="space-y-2 text-center">
          <p className="text-xs font-medium tracking-widest text-primary uppercase">
            Simple Pricing
          </p>
          <h1 className="text-2xl md:text-4xl font-semibold tracking-tight">
            Choose the plan that fits your needs
          </h1>
          <p className="text-muted-foreground text-sm md:text-base max-w-md mx-auto">
            Start building for free and upgrade whenever you need more AI generations.
          </p>
        </div>
        <PricingTable
          appearance={{
            baseTheme: currentTheme === "dark" ? dark : undefined,
            elements: {
              pricingTableCard: "border! shadow-none! rounded-lg!"
            }
          }}
        />
      </section>
    </div>
   );
}
 
export default Page;