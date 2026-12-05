import { ClientLogoCard } from "@/components/home/client-logo-card";
import { Container } from "@/components/layout/container";
import { clients } from "@/lib/clients";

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

        <ul className="mt-10 flex flex-wrap justify-center gap-4 sm:gap-6">
          {clients.map((client) => (
            <li key={client.name} className="w-[calc(50%-0.5rem)] sm:w-52">
              <ClientLogoCard {...client} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
