import type { Metadata } from "next";
import { Building2, Factory, GraduationCap, HeartPulse, School, ShoppingBag } from "lucide-react";
import { CtaBand, PageHead, Wrap } from "@/components/marketing/sections";

export const metadata: Metadata = { title: "Solutions" };

const solutions = [
  { id: "colleges", icon: GraduationCap, name: "Colleges and Universities", text: "Handle the admission-season rush without a queue at the help desk.", sources: "Prospectus, fee structures, academic calendar, hostel rules", asks: ["What is the fee for Computer Engineering?", "Which documents do I need for admission?"] },
  { id: "manufacturing", icon: Factory, name: "Manufacturing Companies", text: "Let buyers and dealers find specifications without waiting for a sales engineer.", sources: "Product catalogues, datasheets, manuals, product photos", asks: ["Which pump handles a 40 m head?", "Is this part compatible with the CX series?"] },
  { id: "ecommerce", icon: ShoppingBag, name: "E-commerce Businesses", text: "Answer product, delivery and returns questions while shoppers are still deciding.", sources: "Product listings, images, shipping and return policies", asks: ["Is this available in a larger size?", "How long do returns take?"] },
  { id: "healthcare", icon: HeartPulse, name: "Healthcare Organizations", text: "Guide patients to services, timings and preparation steps. Not for diagnosis or medical advice.", sources: "Department directory, visiting hours, test preparation leaflets", asks: ["When is the cardiology clinic open?", "Should I fast before this blood test?"], note: "Check your legal and data-protection obligations before handling any patient information." },
  { id: "education", icon: School, name: "Educational Institutions", text: "Give schools, coaching classes and training centres one place for parent and student queries.", sources: "Course outlines, timetables, circulars, fee notices", asks: ["When is the next batch?", "What does the syllabus cover?"] },
  { id: "corporate", icon: Building2, name: "Corporate Websites", text: "Turn a large company site into direct answers for customers, partners and job applicants.", sources: "Website pages, company profile, service brochures, FAQs", asks: ["Which services do you offer in Pune?", "How do I become a vendor?"] },
];

export default function Solutions() {
  return (
    <>
      <PageHead title="An agent that knows your kind of work" text="The same platform, loaded with the content your visitors actually ask about." />
      <Wrap>
        <nav aria-label="Industries" className="mb-4 flex flex-wrap gap-2">
          {solutions.map((s) => <a key={s.id} href={`#${s.id}`} className="rounded-full border px-3 py-1.5 text-sm hover:bg-muted">{s.name}</a>)}
        </nav>
        {solutions.map((s) => (
          <section key={s.id} id={s.id} className="grid scroll-mt-20 gap-6 border-t py-12 md:grid-cols-2">
            <div><s.icon className="size-7 text-primary" /><h2 className="mt-4 text-2xl font-semibold sm:text-3xl">{s.name}</h2><p className="mt-3 max-w-md text-muted-foreground">{s.text}</p>
              <p className="mt-4 text-sm"><strong>Typical sources:</strong> {s.sources}</p>{s.note && <p className="mt-3 text-sm text-warning">{s.note}</p>}</div>
            <div className="self-center rounded-2xl bg-muted p-5"><p className="mb-3 text-sm font-semibold">Visitors ask</p>
              {s.asks.map((a) => <p key={a} className="mb-2 w-fit rounded-2xl rounded-tl-sm border bg-card px-4 py-2.5 text-sm">{a}</p>)}</div>
          </section>
        ))}
      </Wrap>
      <CtaBand />
    </>
  );
}
