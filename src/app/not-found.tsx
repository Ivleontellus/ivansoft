import Link from "next/link";
import { LogoMark } from "@/components/logo";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-start py-32">
      <LogoMark className="h-10 w-10 text-fg" />
      <p className="eyebrow mt-8">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Her var det ingenting.</h1>
      <p className="mt-4 max-w-lg text-lg text-muted">
        Siden finnes ikke, eller den har flyttet. Kanskje er det en idé som ennå ikke har blitt noe?
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">Til forsiden</Link>
        <Link href="/produkter" className="btn btn-ghost">Se produktene</Link>
      </div>
    </div>
  );
}
