import type { Metadata } from "next";
import { ProductShowcase, SectionHeading } from "@/components/sections";
import { t } from "@/i18n";

export const metadata: Metadata = {
  title: "Produkter",
  description: "Nettjenester, apper, spill og vitenskapelige verktøy fra Ivansoft – fra lanserte tjenester til prosjekter under utvikling.",
  alternates: { canonical: "/produkter" },
};

export default function ProductsPage() {
  return (
    <div className="container-page pt-16 md:pt-24">
      <SectionHeading as="h1" eyebrow={t.products.eyebrow} title={t.products.title} lead={t.products.lead} />
      <div className="mt-12">
        <ProductShowcase />
      </div>
    </div>
  );
}
