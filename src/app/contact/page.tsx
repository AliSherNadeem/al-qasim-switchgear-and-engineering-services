import Image from "next/image";
import { Phone, Mail, MapPin, Globe } from "lucide-react";
import { Container } from "@/components/layout/container";
import { AddressText } from "@/components/layout/address-text";
import { ContactForm } from "@/components/contact/contact-form";
import { LocationMap } from "@/components/contact/location-map";
import { siteConfig } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Al-Qasim Switch Gear Manufacturing and Engineering Services.",
  path: "/contact",
});

const headOffice = siteConfig.addresses.find((address) => address.map);

export default function ContactPage() {
  return (
    <Container className="py-16 sm:py-20">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Contact Us
      </h1>
      <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
        Reach out to us using the details below, or send a message using the
        form.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-14">
        <div className="relative aspect-[2/3] w-full max-w-sm">
          <Image
            src="/images/contact-us.jpg"
            alt="Wiring inside an Al-Qasim Switch Gear control panel"
            fill
            sizes="(min-width: 768px) 40vw, 90vw"
            className="rounded-xl object-cover"
          />
        </div>

        <div>
          <ContactForm />

          <dl className="mt-8 flex flex-col gap-4 text-base">
            <div className="flex items-center gap-3">
              <dt>
                <Phone className="size-5 text-primary" aria-hidden="true" />
                <span className="sr-only">Phone</span>
              </dt>
              <dd>
                <a
                  href={siteConfig.phone.href}
                  className="font-medium text-foreground hover:text-primary"
                >
                  {siteConfig.phone.display}
                </a>
              </dd>
            </div>
            <div className="flex items-center gap-3">
              <dt>
                <Mail className="size-5 text-primary" aria-hidden="true" />
                <span className="sr-only">Email</span>
              </dt>
              <dd>
                <a
                  href={siteConfig.email.href}
                  className="font-medium text-foreground hover:text-primary"
                >
                  {siteConfig.email.display}
                </a>
              </dd>
            </div>
            <div className="flex items-center gap-3">
              <dt>
                <Globe className="size-5 text-primary" aria-hidden="true" />
                <span className="sr-only">Website</span>
              </dt>
              <dd>
                <a
                  href={siteConfig.website.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground hover:text-primary"
                >
                  {siteConfig.website.display}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <section
        className="mt-12 grid grid-cols-1 gap-10 sm:mt-16 md:grid-cols-2 md:gap-14"
        aria-labelledby="location-heading"
      >
        <div>
          <h2
            id="location-heading"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Visit Us
          </h2>
          <p className="mt-2 text-base text-muted-foreground">
            Our head office and factory is in Lahore. Use the map to find us.
          </p>
          <dl className="mt-6 flex flex-col gap-6 text-base">
            {siteConfig.addresses.map(({ label, text, map }) => (
              <div key={label} className="flex items-start gap-3">
                <dt>
                  <MapPin className="size-5 text-primary" aria-hidden="true" />
                  <span className="sr-only">{label}</span>
                </dt>
                <dd className="font-medium text-foreground">
                  <span className="block text-sm font-semibold text-muted-foreground">
                    {label}
                  </span>
                  <AddressText text={text} map={map} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {headOffice?.map ? (
          <LocationMap
            title={`Map showing the Al-Qasim Switch Gear ${headOffice.label} in Lahore`}
            embedSrc={headOffice.map.embedSrc}
          />
        ) : null}
      </section>
    </Container>
  );
}
