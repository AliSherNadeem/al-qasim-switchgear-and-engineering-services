import Image from "next/image";
import type { Client } from "@/lib/clients";

export function ClientLogoCard({ name, logo }: Client) {
  return (
    <div className="flex aspect-3/2 items-center justify-center rounded-xl border bg-white p-4 sm:p-5">
      <div className="relative size-full">
        <Image
          src={logo}
          alt={`${name} logo`}
          fill
          sizes="(min-width: 640px) 208px, 45vw"
          className="object-contain"
        />
      </div>
    </div>
  );
}
