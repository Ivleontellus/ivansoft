import type { Metadata } from "next";
import { LabBoard, SectionHeading } from "@/components/sections";
import { t } from "@/i18n";

export const metadata: Metadata = {
  title: "Laboratoriet",
  description: "Ivansoft Labs: ideer, prototyper, eksperimenter og produkter som fortsatt er under utvikling.",
  alternates: { canonical: "/laboratoriet" },
};

export default function LabPage() {
  return (
    <div className="container-page pt-16 md:pt-24">
      <SectionHeading
        as="h1"
        eyebrow={t.lab.eyebrow}
        title={t.lab.title}
        lead={
          <>
            Her havner ideene som ennå ikke er ferdige.
            <br />
            Noen blir til produkter. Andre blir til erfaring.
          </>
        }
      />
      <div className="mt-12">
        <LabBoard />
      </div>
    </div>
  );
}
