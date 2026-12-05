import Link from "next/link";
import { ClientLogoGrid } from "@/components/clients/client-logo-grid";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export function ClientsSection() {
  return (
    <section id="clients" className="scroll-mt-24 bg-muted/40 py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Our Valuable Clients
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            We have worked with clients across a range of industries.
          </p>
        </div>

        <ClientLogoGrid className="mt-10" />

        <div className="mt-10 text-center">
          <Button asChild size="lg" className="h-11 px-6">
            <Link href="/clients">More about our clients</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
