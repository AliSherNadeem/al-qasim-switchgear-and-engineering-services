import Link from "next/link";
import { ClientLogoGrid } from "@/components/clients/client-logo-grid";
import { Container } from "@/components/layout/container";
import { PageBreadcrumb } from "@/components/layout/page-breadcrumb";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { buildPageMetadata } from "@/lib/metadata";
import { getBreadcrumbJsonLd } from "@/lib/structured-data";

export const metadata = buildPageMetadata({
  title: "Our Clients",
  description:
    "Al-Qasim Switch Gear clients include Pakistan State Oil, Attock Petroleum, Engro, Unilever, Nishat Mills, Habib Bank and Meezan Bank.",
  path: "/clients",
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Our Clients", path: "/clients" },
];

const linkClasses =
  "font-medium text-primary underline underline-offset-4 hover:no-underline";

export default function ClientsPage() {
  return (
    <Container className="py-16 sm:py-20">
      <JsonLd data={getBreadcrumbJsonLd(breadcrumbs)} />
      <PageBreadcrumb entries={breadcrumbs} />

      <h1 className="mt-8 text-3xl font-bold tracking-tight sm:mt-10 sm:text-4xl">
        Our Clients
      </h1>
      <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
        We manufacture and install switchgear and control panels for companies
        across Pakistan. These are some of the names we have worked with.
      </p>

      <section className="mt-10" aria-labelledby="client-list-heading">
        <h2 id="client-list-heading" className="sr-only">
          Client list
        </h2>
        <ClientLogoGrid />
      </section>

      <section className="mt-16 max-w-3xl" aria-labelledby="sectors-heading">
        <h2
          id="sectors-heading"
          className="text-2xl font-bold tracking-tight sm:text-3xl"
        >
          Who we work with
        </h2>
        <div className="mt-4 flex flex-col gap-4 text-base text-muted-foreground sm:text-lg">
          <p>
            Our clients come from different lines of business. They include fuel
            companies such as Pakistan State Oil and Attock Petroleum, and
            manufacturers such as Engro, Unilever and Nishat Mills. We also count
            Meezan Bank among them.
          </p>
          <p>
            Every site has its own load, layout and number of circuits, so we
            build each panel to order. We handle the work ourselves, from the
            first drawing through wiring, testing and installation.
          </p>
          <p>
            You can see the{" "}
            <Link href="/products" className={linkClasses}>
              panels and equipment we build
            </Link>{" "}
            or read more{" "}
            <Link href="/about" className={linkClasses}>
              about our company
            </Link>
            .
          </p>
        </div>
      </section>

      <section
        className="mt-16 rounded-xl bg-muted/40 p-6 sm:p-10"
        aria-labelledby="enquiry-heading"
      >
        <h2
          id="enquiry-heading"
          className="text-2xl font-bold tracking-tight sm:text-3xl"
        >
          Have a project in mind?
        </h2>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground sm:text-lg">
          Tell us what your site needs and we will talk through the panel with
          you.
        </p>
        <Button asChild size="lg" className="mt-6 h-11 px-6">
          <Link href="/contact">Contact us</Link>
        </Button>
      </section>
    </Container>
  );
}
