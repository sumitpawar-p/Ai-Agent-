import type { Metadata } from "next";
import { Building2, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/marketing/contact-form";
import { PageHead, Wrap } from "@/components/marketing/sections";
import { Card } from "@/components/ui/card";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHead title="Talk to us" text="Tell us what your visitors ask most, and what content you have to answer it." />
      <Wrap className="grid gap-10 pb-20 lg:grid-cols-[3fr_2fr]">
        <Card className="p-6 sm:p-8"><ContactForm /></Card>
        <ul className="space-y-6">
          {[[Mail, "Business email", site.email], [Phone, "Phone", site.phone], [Building2, "Company", site.company], [MapPin, "Address", site.address]].map(([Icon, label, value]) => {
            const I = Icon as typeof Mail;
            return <li key={label as string} className="flex gap-4"><I className="mt-1 size-5 text-primary" /><div><p className="font-semibold">{label as string}</p><p className="text-muted-foreground">{value as string}</p></div></li>;
          })}
        </ul>
      </Wrap>
    </>
  );
}
