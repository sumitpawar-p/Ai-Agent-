import type { Metadata } from "next";
import { PageHead, Wrap } from "@/components/marketing/sections";
import { Plans } from "@/components/marketing/plans";

export const metadata: Metadata = { title: "Pricing" };

export default function Pricing() {
  return (
    <>
      <PageHead title="Start with one agent, grow when you need to" text="Prices shown are placeholders in Indian rupees and will change before launch." />
      <Wrap className="pb-20"><Plans /></Wrap>
    </>
  );
}
